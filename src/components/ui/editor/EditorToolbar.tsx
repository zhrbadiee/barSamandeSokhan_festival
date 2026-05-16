// EditorToolbar.tsx
import {
  Bold, Italic, Underline, AlignLeft,
  AlignCenter, AlignRight, List,
  Link2, Image as ImageIcon, Undo, Redo
} from "lucide-react"
import { HeadingSelect } from "./HeadingSelect"
import { FontSizeSelect } from "./FontSizeSelect"
import { ToolbarButton } from "./ToolbarButton"
import  ColorPicker  from "./ColorPicker"
import { Editor } from "@tiptap/react"

export function EditorToolbar({ editor }: { editor: Editor }) {
  if (!editor) return null

  return (
    <div className="flex flex-wrap items-center gap-1 border-b p-1 md:p-2">
      <HeadingSelect editor={editor} />
      <FontSizeSelect editor={editor} />

      <div className="h-5 md:h-8 border border-gray-200 rounded-xl " />

      <ToolbarButton
        onClick={() => editor.chain().focus().toggleBold().run()}
        active={editor.isActive("bold")}
      >
        <Bold className="h-3 w-3 md:h-5 md:w-5" />
      </ToolbarButton>

      <ToolbarButton
        onClick={() => editor.chain().focus().toggleItalic().run()}
        active={editor.isActive("italic")}
      >
        <Italic className="h-3 w-3 md:h-5 md:w-5" />
      </ToolbarButton>

      <ToolbarButton
        onClick={() => editor.chain().focus().toggleUnderline().run()}
        active={editor.isActive("underline")}
      >
        <Underline className="h-3 w-3 md:h-5 md:w-5" />
      </ToolbarButton>

       <div className="h-5 md:h-9 border border-gray-200 rounded-xl " />

      <ColorPicker editor={editor} />

      <div className="h-5 md:h-8 border border-gray-200 rounded-xl " />

      <ToolbarButton
        onClick={() => editor.chain().focus().setTextAlign("right").run()}
        active={editor.isActive({ textAlign: "right" })}
      >
        <AlignRight className="h-3 w-3 md:h-5 md:w-5" />
      </ToolbarButton>

      <ToolbarButton
        onClick={() => editor.chain().focus().setTextAlign("center").run()}
        active={editor.isActive({ textAlign: "center" })}
      >
        <AlignCenter className="h-3 w-3 md:h-5 md:w-5" />
      </ToolbarButton>

      <ToolbarButton
        onClick={() => editor.chain().focus().setTextAlign("left").run()}
        active={editor.isActive({ textAlign: "left" })}
      >
        <AlignLeft className="h-3 w-3 md:h-5 md:w-5" />
      </ToolbarButton>

      <ToolbarButton
        onClick={() => editor.chain().focus().toggleBulletList().run()}
        active={editor.isActive("bulletList")}
      >
        <List className="h-3 w-3 md:h-5 md:w-5" />
      </ToolbarButton>

      <div className="h-5 md:h-8 border border-gray-200 rounded-xl " />

      {/* <ToolbarButton
        onClick={() => {
          const url = prompt("لینک را وارد کنید")
          if (url) editor.chain().focus().setLink({ href: url }).run()
        }}
      >
        <Link2 className="h-3 w-3 md:h-5 md:w-5" />
      </ToolbarButton> */}

      <ToolbarButton
        onClick={() => editor.chain().focus().undo().run()}
        disabled={!editor.can().undo()}
      >
        <Undo className="h-3 w-3 md:h-5 md:w-5" />
      </ToolbarButton>

      <ToolbarButton
        onClick={() => editor.chain().focus().redo().run()}
        disabled={!editor.can().redo()}
      >
        <Redo className="h-3 w-3 md:h-5 md:w-5" />
      </ToolbarButton>
    </div>
  )
}

