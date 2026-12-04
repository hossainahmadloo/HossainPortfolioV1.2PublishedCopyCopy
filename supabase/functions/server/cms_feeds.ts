import type { BlogPost, CmsSettings } from "./cms_types.ts";

const escapeXml = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const postUrl = (settings: CmsSettings, post: BlogPost) =>
  `${settings.siteUrl.replace(/\/$/, "")}/blog/${encodeURIComponent(post.slug)}`;

export function rss(posts: BlogPost[], settings: CmsSettings) {
  const items = posts
    .map(
      (post) => `<item>
  <title>${escapeXml(post.title)}</title>
  <link>${escapeXml(postUrl(settings, post))}</link>
  <guid>${escapeXml(postUrl(settings, post))}</guid>
  <description>${escapeXml(post.excerpt || post.aiMetadata.summary)}</description>
  <pubDate>${new Date(post.publishedAt ?? post.updatedAt).toUTCString()}</pubDate>
</item>`,
    )
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel>
<title>${escapeXml(settings.blogTitle)}</title>
<link>${escapeXml(`${settings.siteUrl.replace(/\/$/, "")}/blog`)}</link>
<description>${escapeXml(settings.blogDescription)}</description>
${items}
</channel></rss>`;
}

export function sitemap(posts: BlogPost[], settings: CmsSettings) {
  const urls = posts
    .map(
      (post) => `<url><loc>${escapeXml(postUrl(settings, post))}</loc><lastmod>${post.updatedAt}</lastmod></url>`,
    )
    .join("");
  return `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`;
}

export function jsonFeed(posts: BlogPost[], settings: CmsSettings) {
  return {
    version: "https://jsonfeed.org/version/1.1",
    title: settings.blogTitle,
    home_page_url: `${settings.siteUrl.replace(/\/$/, "")}/blog`,
    feed_url: "",
    description: settings.blogDescription,
    language: "fa",
    items: posts.map((post) => ({
      id: post.id,
      url: postUrl(settings, post),
      title: post.title,
      summary: post.aiMetadata.summary || post.excerpt,
      date_published: post.publishedAt ?? post.updatedAt,
      date_modified: post.updatedAt,
      tags: post.tags,
    })),
  };
}

export function llms(posts: BlogPost[], settings: CmsSettings, full = false) {
  const header = `# ${settings.blogTitle}\n\n${settings.blogDescription}\n\nAuthor: ${settings.authorName} — ${settings.authorTitle}\n`;
  const entries = posts
    .map((post) => {
      const summary = post.aiMetadata.summary || post.excerpt;
      const takeaways = full && post.aiMetadata.keyTakeaways.length
        ? `\nKey takeaways:\n${post.aiMetadata.keyTakeaways.map((item) => `- ${item}`).join("\n")}`
        : "";
      return `## ${post.title}\nURL: ${postUrl(settings, post)}\n${summary}${takeaways}`;
    })
    .join("\n\n");
  return `${header}\n${entries}\n`;
}
