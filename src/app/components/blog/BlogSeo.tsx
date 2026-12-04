import { useEffect } from "react";
import type { BlogPost } from "../../lib/blog-types";

function setMeta(selector: string, attributes: Record<string, string>) {
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement("meta");
    element.dataset.blogSeo = "true";
    document.head.appendChild(element);
  }
  Object.entries(attributes).forEach(([key, value]) => element?.setAttribute(key, value));
}

export function BlogSeo({
  post,
  listing = false,
}: {
  post?: BlogPost;
  listing?: boolean;
}) {
  useEffect(() => {
    const originalTitle = document.title;
    const title = post?.seo.title || post?.title || "وبلاگ حسین احمدلو";
    const description =
      post?.seo.description ||
      post?.excerpt ||
      "یادداشت‌هایی درباره طراحی محصول، سیستم‌های پیچیده و هوش مصنوعی";
    const canonical =
      post?.seo.canonicalUrl ||
      `${window.location.origin}${listing ? "/blog" : window.location.pathname}`;

    document.title = title;
    setMeta('meta[name="description"]', { name: "description", content: description });
    setMeta('meta[property="og:title"]', { property: "og:title", content: title });
    setMeta('meta[property="og:description"]', { property: "og:description", content: description });
    setMeta('meta[property="og:type"]', { property: "og:type", content: post ? "article" : "website" });
    setMeta('meta[property="og:url"]', { property: "og:url", content: canonical });
    setMeta('meta[name="twitter:card"]', { name: "twitter:card", content: "summary_large_image" });
    setMeta('meta[name="robots"]', {
      name: "robots",
      content: post?.seo.noIndex ? "noindex, nofollow" : "index, follow",
    });
    if (post?.cover?.url) {
      setMeta('meta[property="og:image"]', { property: "og:image", content: post.cover.url });
    }
    if (post?.publishedAt) {
      setMeta('meta[property="article:published_time"]', {
        property: "article:published_time",
        content: post.publishedAt,
      });
    }

    let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = document.createElement("link");
      link.rel = "canonical";
      link.dataset.blogSeo = "true";
      document.head.appendChild(link);
    }
    link.href = canonical;

    let script: HTMLScriptElement | null = null;
    if (post) {
      script = document.createElement("script");
      script.type = "application/ld+json";
      script.dataset.blogSeo = "true";
      const graph: Array<Record<string, unknown>> = [
        {
          "@type": "BlogPosting",
          headline: post.title,
          description,
          image: post.cover?.url,
          datePublished: post.publishedAt,
          dateModified: post.updatedAt,
          inLanguage: "fa-IR",
          author: { "@type": "Person", name: post.author.name, jobTitle: post.author.title },
          mainEntityOfPage: canonical,
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "خانه", item: window.location.origin },
            { "@type": "ListItem", position: 2, name: "بلاگ", item: `${window.location.origin}/blog` },
            { "@type": "ListItem", position: 3, name: post.title, item: canonical },
          ],
        },
      ];
      if (post.aiMetadata.faq.length > 0) {
        graph.push({
          "@type": "FAQPage",
          mainEntity: post.aiMetadata.faq.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: { "@type": "Answer", text: item.answer },
          })),
        });
      }
      script.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@graph": graph,
      });
      document.head.appendChild(script);
    }

    return () => {
      document.title = originalTitle;
      script?.remove();
      document.head
        .querySelectorAll("[data-blog-seo='true']")
        .forEach((element) => element.remove());
    };
  }, [listing, post]);

  return null;
}
