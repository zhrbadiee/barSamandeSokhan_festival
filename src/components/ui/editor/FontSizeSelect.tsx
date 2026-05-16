// FontSizeSelect.tsx
import { Editor } from "@tiptap/react"

const sizes = ["12px", "14px", "16px", "18px", "24px", "32px"]

export function FontSizeSelect({ editor }: { editor: Editor }) {
  return (
    <select
      className="h-6 w-20 text-xs md:h-8 lg:h-9 lg:w-28 lg:text-base rounded-md border lg:px-2"
      onChange={(e) =>
        editor.chain().focus().setMark("textStyle", {
          fontSize: e.target.value,
        }).run()
      }
    >
      <option value="">Font size</option>
      {sizes.map((s) => (
        <option key={s} value={s}>{s}</option>
      ))}
    </select>
  )
}
