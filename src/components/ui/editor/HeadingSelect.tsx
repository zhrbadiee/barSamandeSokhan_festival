// HeadingSelect.tsx
import { Editor } from "@tiptap/react"

export function HeadingSelect({ editor }: { editor: Editor }) {
  return (
    <select
      className="h-6 w-20 text-xs md:h-8 lg:h-9 lg:w-28 lg:text-base rounded-md border lg:px-2"
      value={
        editor.isActive("heading", { level: 1 }) ? "h1" :
        editor.isActive("heading", { level: 2 }) ? "h2" :
        editor.isActive("heading", { level: 3 }) ? "h3" :
        "p"
      }
      onChange={(e) => {
        const value = e.target.value

        if (value === "p") {
          editor.chain().focus().setParagraph().run()
        } else {
          editor
            .chain()
            .focus()
            .toggleHeading({ level: Number(value[1]) as 1 | 2 | 3 })
            .run()
        }
      }}
    >
      <option value="p">Normal</option>
      <option value="h1">Heading 1</option>
      <option value="h2">Heading 2</option>
      <option value="h3">Heading 3</option>
    </select>
  )
}
