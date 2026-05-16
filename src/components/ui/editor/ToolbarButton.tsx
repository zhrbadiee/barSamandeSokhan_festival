// ToolbarButton.tsx
interface Props {
  onClick: () => void
  active?: boolean
  disabled?: boolean
  children: React.ReactNode
}

export function ToolbarButton({
  onClick,
  active,
  disabled,
  children,
}: Props) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`
        flex items-center justify-center rounded-md
        border text-muted-foreground h-6 w-6 md:h-7 md:w-7 lg:h-9 lg:w-9
        hover:bg-muted transition
        ${active ? "bg-muted text-foreground" : ""}
        ${disabled ? "opacity-50 cursor-not-allowed" : ""}
      `}
    >
      {children}
    </button>
  )
}
