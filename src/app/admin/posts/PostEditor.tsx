"use client";

import { useState } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { Bold, Italic, List, ListOrdered, Heading2 } from "lucide-react";

type Props = {
  name: string;
  initialContent?: string;
};

export default function PostEditor({ name, initialContent = "" }: Props) {
  const [html, setHtml] = useState(initialContent);

  const editor = useEditor({
    extensions: [StarterKit],
    content: initialContent,
    immediatelyRender: false,
    onUpdate: ({ editor }) => {
      setHtml(editor.getHTML());
    },
    editorProps: {
      attributes: {
        class:
          "prose prose-neutral max-w-none min-h-[240px] rounded-b-lg border border-t-0 border-neutral-300 px-4 py-3 outline-none",
      },
    },
  });

  if (!editor) return null;

  return (
    <div>
      <div className="flex items-center gap-1 rounded-t-lg border border-neutral-300 bg-neutral-50 p-2">
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBold().run()}
          className={`rounded p-1.5 hover:bg-neutral-200 ${
            editor.isActive("bold") ? "bg-neutral-200" : ""
          }`}
        >
          <Bold size={16} />
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleItalic().run()}
          className={`rounded p-1.5 hover:bg-neutral-200 ${
            editor.isActive("italic") ? "bg-neutral-200" : ""
          }`}
        >
          <Italic size={16} />
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
          className={`rounded p-1.5 hover:bg-neutral-200 ${
            editor.isActive("heading", { level: 2 }) ? "bg-neutral-200" : ""
          }`}
        >
          <Heading2 size={16} />
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          className={`rounded p-1.5 hover:bg-neutral-200 ${
            editor.isActive("bulletList") ? "bg-neutral-200" : ""
          }`}
        >
          <List size={16} />
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          className={`rounded p-1.5 hover:bg-neutral-200 ${
            editor.isActive("orderedList") ? "bg-neutral-200" : ""
          }`}
        >
          <ListOrdered size={16} />
        </button>
      </div>

      <EditorContent editor={editor} />

      {/* Sekarang value-nya benar-benar sinkron dengan isi editor terbaru */}
      <input type="hidden" name={name} value={html} />
    </div>
  );
}