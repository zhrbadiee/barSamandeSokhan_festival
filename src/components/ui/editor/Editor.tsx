// // Editor.tsx
// "use client";

// import { useEditor, EditorContent } from "@tiptap/react";

// import StarterKit from "@tiptap/starter-kit";
// import Underline from "@tiptap/extension-underline";
// import { TextStyle } from "@tiptap/extension-text-style";
// import Color from "@tiptap/extension-color";
// import { Highlight } from "@tiptap/extension-highlight";
// import Link from "@tiptap/extension-link";
// import TextAlign from "@tiptap/extension-text-align";
// import { EditorToolbar } from "./EditorToolbar";

// export function Editor({ value, onChange }: any) {
//   const editor = useEditor({
//     immediatelyRender: false,

//     extensions: [
//       StarterKit.configure({
//         heading: {
//           levels: [1, 2, 3],
//         },
//       }),
//       Underline,
//       TextStyle,
//       Color,
//       Highlight.configure({
//         multicolor: true,
//       }),

//       Link.configure({
//         openOnClick: false,
//       }),

//       TextAlign.configure({
//         types: ["heading", "paragraph"],
//       }),
//     ],

//     content: value,

//     onUpdate: ({ editor }) => {
//       onChange(editor.getHTML());
//       console.log(editor.getJSON());
//     },

//     editorProps: {
//       attributes: {
//         class:
//           "min-h-[100px] p-4 focus:outline-none max-w-none rtl text-right [&_h1]:text-3xl [&_h1]:font-bold [&_h1]:my-4 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:my-3 [&_h3]:text-xl [&_h3]:font-semibold [&_h3]:my-2",
//         dir: "rtl",
//       },
//     },
//   });

//   if (!editor) return null;

//   return (
//     <div className="overflow-hidden rounded-xl border bg-white">
//       {/* Toolbar */}
//       <EditorToolbar editor={editor} />

//       {/* Editor */}
//       <EditorContent editor={editor} />
//     </div>
//   );
// }


/////
"use client";

import { useEditor, EditorContent } from "@tiptap/react";

import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";
import { TextStyle } from "@tiptap/extension-text-style";
import Color from "@tiptap/extension-color";
import { Highlight } from "@tiptap/extension-highlight";
import Link from "@tiptap/extension-link";
import TextAlign from "@tiptap/extension-text-align";

import { EditorToolbar } from "./EditorToolbar";

export function Editor({ value, onChange }: any) {
  const editor = useEditor({
    immediatelyRender: false,

    extensions: [
      StarterKit.configure({
        heading: {
          levels: [1, 2, 3],
        },
        link: false,
        underline: false,
      }),

      Underline,

      TextStyle,

      Color,

      Highlight.configure({
        multicolor: true,
      }),

      Link.configure({
        openOnClick: false,
        autolink: true,
        linkOnPaste: true,
      }),

      TextAlign.configure({
        types: ["heading", "paragraph"],
      }),
    ],

    content: value,

    onUpdate: ({ editor }) => {
      const html = editor.getHTML();
      onChange(html);
    },

    editorProps: {
      attributes: {
        class:
          "min-h-[120px] p-4 focus:outline-none max-w-none rtl text-right [&_h1]:text-3xl [&_h1]:font-bold [&_h1]:my-4 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:my-3 [&_h3]:text-xl [&_h3]:font-semibold [&_h3]:my-2",
        dir: "rtl",
      },
    },
  });

  if (!editor) return null;

  return (
    <div className="overflow-hidden rounded-xl border bg-white">
      <EditorToolbar editor={editor} />
      <EditorContent editor={editor} />
    </div>
  );
}
