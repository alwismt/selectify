"use client";

import { useEffect } from "react";
import { EditorContent, useEditor } from "@tiptap/react";
import Placeholder from "@tiptap/extension-placeholder";
import StarterKit from "@tiptap/starter-kit";
import { sanitizeHtml } from "@/lib/sanitizeHtml";

type ProductDescriptionEditorProps = {
  value: string;
  onChange: (html: string) => void;
  error?: string;
  disabled?: boolean;
  placeholder?: string;
};

const toolbarButtonClass = (active: boolean) =>
  `inline-flex items-center justify-center rounded px-2 py-1 text-custom-sm font-medium ease-out duration-200 ${
    active
      ? "bg-blue/10 text-blue"
      : "text-dark hover:bg-gray-2 disabled:opacity-50"
  }`;

export default function ProductDescriptionEditor({
  value,
  onChange,
  error,
  disabled = false,
  placeholder = "Start writing your product description...",
}: ProductDescriptionEditorProps) {
  const sanitizedValue = sanitizeHtml(value ?? "");

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: { levels: [2, 3, 4] },
        blockquote: false,
        code: false,
        codeBlock: false,
        horizontalRule: false,
        strike: false,
      }),
      Placeholder.configure({
        placeholder,
        showOnlyCurrent: false,
        showOnlyWhenEditable: true,
      }),
    ],
    content: sanitizedValue || "",
    editable: !disabled,
    immediatelyRender: false,
    editorProps: {
      attributes: {
        class:
          "min-h-[140px] max-h-[320px] overflow-y-auto px-5 py-2.5 outline-none text-dark [&_h2]:text-xl [&_h2]:font-medium [&_h2]:mb-2 [&_h3]:text-lg [&_h3]:font-medium [&_h3]:mb-2 [&_h4]:text-base [&_h4]:font-medium [&_h4]:mb-1.5 [&_p]:mb-2 [&_ul]:mb-2 [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:mb-2 [&_ol]:list-decimal [&_ol]:pl-5 [&_li]:mb-0.5",
      },
    },
    onUpdate: ({ editor: current }) => {
      const next = sanitizeHtml(current.getHTML());
      onChange(next);
    },
  });

  useEffect(() => {
    if (!editor) return;
    const incoming = sanitizeHtml(value ?? "");
    const current = sanitizeHtml(editor.getHTML());
    if (incoming !== current) {
      editor.commands.setContent(incoming || "", { emitUpdate: false });
    }
  }, [editor, value]);

  useEffect(() => {
    if (!editor) return;
    editor.setEditable(!disabled);
  }, [editor, disabled]);

  return (
    <div>
      <div
        className={`rounded-md border bg-white outline-none duration-200 focus-within:border-blue focus-within:ring-2 focus-within:ring-blue/10 ${
          error
            ? "border-red focus-within:border-red focus-within:ring-red/10"
            : "border-gray-3"
        } ${disabled ? "bg-gray-1 text-dark-4" : ""}`}
      >
        <div className="flex flex-wrap gap-1 border-b border-gray-3 bg-white px-2 py-1.5">
          <button
            type="button"
            disabled={disabled || !editor}
            aria-label="Bold"
            aria-pressed={editor?.isActive("bold") ?? false}
            className={toolbarButtonClass(editor?.isActive("bold") ?? false)}
            onClick={() => editor?.chain().focus().toggleBold().run()}
          >
            B
          </button>
          <button
            type="button"
            disabled={disabled || !editor}
            aria-label="Italic"
            aria-pressed={editor?.isActive("italic") ?? false}
            className={toolbarButtonClass(editor?.isActive("italic") ?? false)}
            onClick={() => editor?.chain().focus().toggleItalic().run()}
          >
            <span className="italic">I</span>
          </button>
          <button
            type="button"
            disabled={disabled || !editor}
            aria-label="Heading 2"
            aria-pressed={editor?.isActive("heading", { level: 2 }) ?? false}
            className={toolbarButtonClass(
              editor?.isActive("heading", { level: 2 }) ?? false
            )}
            onClick={() =>
              editor?.chain().focus().toggleHeading({ level: 2 }).run()
            }
          >
            H2
          </button>
          <button
            type="button"
            disabled={disabled || !editor}
            aria-label="Heading 3"
            aria-pressed={editor?.isActive("heading", { level: 3 }) ?? false}
            className={toolbarButtonClass(
              editor?.isActive("heading", { level: 3 }) ?? false
            )}
            onClick={() =>
              editor?.chain().focus().toggleHeading({ level: 3 }).run()
            }
          >
            H3
          </button>
          <button
            type="button"
            disabled={disabled || !editor}
            aria-label="Heading 4"
            aria-pressed={editor?.isActive("heading", { level: 4 }) ?? false}
            className={toolbarButtonClass(
              editor?.isActive("heading", { level: 4 }) ?? false
            )}
            onClick={() =>
              editor?.chain().focus().toggleHeading({ level: 4 }).run()
            }
          >
            H4
          </button>
          <button
            type="button"
            disabled={disabled || !editor}
            aria-label="Bullet list"
            aria-pressed={editor?.isActive("bulletList") ?? false}
            className={toolbarButtonClass(
              editor?.isActive("bulletList") ?? false
            )}
            onClick={() => editor?.chain().focus().toggleBulletList().run()}
          >
            • List
          </button>
          <button
            type="button"
            disabled={disabled || !editor}
            aria-label="Ordered list"
            aria-pressed={editor?.isActive("orderedList") ?? false}
            className={toolbarButtonClass(
              editor?.isActive("orderedList") ?? false
            )}
            onClick={() => editor?.chain().focus().toggleOrderedList().run()}
          >
            1. List
          </button>
        </div>
        <EditorContent editor={editor} />
      </div>
      {error ? (
        <p className="mt-2 text-custom-sm text-red">{error}</p>
      ) : null}
    </div>
  );
}
