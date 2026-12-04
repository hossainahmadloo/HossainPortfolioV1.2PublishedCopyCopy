import Image from "@tiptap/extension-image";
import Link from "@tiptap/extension-link";
import TextAlign from "@tiptap/extension-text-align";
import { EditorContent, useEditor, type JSONContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";

export function ArticleRenderer({ content }: { content: JSONContent }) {
  const editor = useEditor({
    immediatelyRender: false,
    editable: false,
    extensions: [
      StarterKit,
      Link.configure({
        openOnClick: true,
        HTMLAttributes: { rel: "noopener noreferrer nofollow" },
        protocols: ["http", "https", "mailto"],
      }),
      Image,
      TextAlign.configure({ types: ["heading", "paragraph"] }),
    ],
    content,
    editorProps: {
      attributes: {
        class: "blog-article-content",
        dir: "rtl",
      },
    },
  });

  if (!editor) return <div className="min-h-52 animate-pulse rounded-xl bg-white/[0.03]" />;
  return <EditorContent editor={editor} />;
}
