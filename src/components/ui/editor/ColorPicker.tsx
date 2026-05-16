"use client";

import { Editor } from "@tiptap/core";
import {
  Check,
  Highlighter,
  Palette,
  RotateCcw,
} from "lucide-react";
import {
  HexColorInput,
  HexColorPicker,
} from "react-colorful";
import {
  useEffect,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";

const DEFAULT_COLORS = [
  "#000000",
  "#ffffff",
  "#ef4444",
  "#f97316",
  "#eab308",
  "#22c55e",
  "#06b6d4",
  "#3b82f6",
  "#8b5cf6",
  "#ec4899",
];

export default function ColorPicker({
  editor,
}: {
  editor: Editor;
}) {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<"text" | "highlight">(
    "text"
  );
  const [textColor, setTextColor] = useState(
    "#000000"
  );
  const [highlightColor, setHighlightColor] = useState(
    "#fef08a"
  );
  const [recentColors, setRecentColors] =
    useState<string[]>([]);

  const buttonRef = useRef<HTMLButtonElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);

  // To position popup
  const [coords, setCoords] = useState<{
    top: number;
    left: number;
  }>({ top: 0, left: 0 });

  // sync color with editor
  useEffect(() => {
    const current =
      editor.getAttributes("textStyle").color;
    if (current) setTextColor(current);
  }, [editor]);

  // close on outside click
  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (
        buttonRef.current &&
        buttonRef.current.contains(
          e.target as Node
        )
      )
        return;
      if (
        popoverRef.current &&
        !popoverRef.current.contains(
          e.target as Node
        )
      ) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener(
        "mousedown",
        onClick
      );
    };
  }, []);

  // update popup position when open
  useEffect(() => {
    if (open && buttonRef.current) {
      const rect =
        buttonRef.current.getBoundingClientRect();
      setCoords({
        top: rect.top + window.scrollY - 140, // up above button
        left: rect.left + window.scrollX,
      });
    }
  }, [open]);

  function addRecentColor(color: string) {
    setRecentColors((prev) => {
      const updated = [
        color,
        ...prev.filter((c) => c !== color),
      ];
      return updated.slice(0, 8);
    });
  }

  function applyTextColor(color: string) {
    setTextColor(color);
    editor.chain().focus().setColor(color).run();
    addRecentColor(color);
  }

  function applyHighlight(color: string) {
    setHighlightColor(color);
    editor
      .chain()
      .focus()
      .setHighlight({ color })
      .run();
    addRecentColor(color);
  }

  function clearFormatting() {
    if (mode === "text") {
      editor.chain().focus().unsetColor().run();
      setTextColor("#000000");
    } else {
      editor.chain().focus().unsetHighlight().run();
    }
  }

  const activeColor =
    mode === "text" ? textColor : highlightColor;

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex h-6 w-6 md:h-7 md:w-7 lg:h-9 lg:w-9 items-center justify-center rounded-md border bg-white transition hover:bg-gray-100 dark:border-neutral-700 dark:bg-neutral-900 dark:hover:bg-neutral-800"
        title="Colors"
      >
        <div className="relative mx-auto">
          <Palette className="h-3 w-3 md:h-5 md:w-5" />
          {/* <span
            className="absolute -bottom-1 left-1/2 h-1.5 w-4 -translate-x-1/2 rounded-full border"
            style={{ backgroundColor: activeColor }}
          /> */}
        </div>
      </button>

      {open &&
        createPortal(
          <div
            ref={popoverRef}
            style={{
              position: "absolute",
              top: coords.top,
              left: coords.left,
              width: 210,
              background:
                "white",
              borderRadius:
                12,
              padding: 8,
              boxShadow:
                "0 8px 24px rgba(0,0,0,0.15)",
              zIndex: 9999,
            }}
          >
            {/* mode switch */}
            <div className="mb-2 flex gap-2">
              <button
                onClick={() =>
                  setMode(
                    "text"
                  )
                }
                className={`flex flex-1 items-center justify-center gap-1 rounded-md px-2 py-1 text-xs transition ${
                  mode === "text"
                    ? "bg-black text-white dark:bg-white dark:text-black"
                    : "bg-gray-100 hover:bg-gray-200 dark:bg-neutral-800 dark:hover:bg-neutral-700"
                }`}
              >
                <Palette size={13} />
                Text
              </button>

              <button
                onClick={() =>
                  setMode(
                    "highlight"
                  )
                }
                className={`flex flex-1 items-center justify-center gap-1 rounded-md px-2 py-1 text-xs transition ${
                  mode ===
                  "highlight"
                    ? "bg-black text-white dark:bg-white dark:text-black"
                    : "bg-gray-100 hover:bg-gray-200 dark:bg-neutral-800 dark:hover:bg-neutral-700"
                }`}
              >
                <Highlighter
                  size={13}
                />
                Mark
              </button>
            </div>

            <div className="flex justify-center">
              <HexColorPicker
                color={activeColor}
                onChange={(value) => {
                  if (mode === "text")
                    applyTextColor(
                      value
                    );
                  else
                    applyHighlight(
                      value
                    );
                }}
                style={{
                  width: 180,
                  height: 110,
                }}
              />
            </div>

            <div className="mt-2">
              <HexColorInput
                color={
                  activeColor
                }
                prefixed
                onChange={(value) => {
                  const v =
                    value.startsWith(
                      "#"
                    )
                      ? value
                      : "#" +
                        value;

                  if (mode === "text")
                    applyTextColor(
                      v
                    );
                  else
                    applyHighlight(
                      v
                    );
                }}
                className="w-full rounded-md border px-2 py-1 text-center font-mono text-xs  outline-none focus:ring-2 focus:ring-blue-500 dark:border-neutral-700 dark:bg-neutral-800"
              />
            </div>

            <div className="mt-3">
              <div className="mb-1 text-[10px] font-medium text-gray-500 dark:text-gray-400">
                Presets
              </div>

              <div className="flex flex-wrap gap-1.5">
                {DEFAULT_COLORS.map(
                  (c) => (
                    <button
                      key={c}
                      onClick={() => {
                        if (
                          mode ===
                          "text"
                        )
                          applyTextColor(
                            c
                          );
                        else
                          applyHighlight(
                            c
                          );
                      }}
                      className="relative h-5 w-5 rounded-full border transition hover:scale-110"
                      style={{
                        backgroundColor:
                          c,
                      }}
                    >
                      {activeColor ===
                        c && (
                        <Check
                          size={10}
                          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-white mix-blend-difference"
                        />
                      )}
                    </button>
                  )
                )}
              </div>
            </div>

            {recentColors.length >
              0 && (
              <div className="mt-3">
                <div className="mb-1 text-[10px] font-medium text-gray-500 dark:text-gray-400">
                  Recent
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {recentColors.map(
                    (c) => (
                      <button
                        key={c}
                        onClick={() => {
                          if (
                            mode ===
                            "text"
                          )
                            applyTextColor(
                              c
                            );
                          else
                            applyHighlight(
                              c
                            );
                        }}
                        className="h-5 w-5 rounded-full border transition hover:scale-110"
                        style={{
                          backgroundColor:
                            c,
                        }}
                      />
                    )
                  )}
                </div>
              </div>
            )}

            <div className="mt-3 flex gap-2">
              <button
                onClick={
                  clearFormatting
                }
                className="flex flex-1 items-center justify-center gap-1 rounded-md border px-2 py-1 text-xs transition hover:bg-gray-100 dark:border-neutral-700 dark:hover:bg-neutral-800"
              >
                <RotateCcw size={12} />
                Clear
              </button>

              <button
                onClick={() =>
                  setOpen(false)
                }
                className="flex flex-1 items-center justify-center rounded-md bg-black px-2 py-1 text-xs text-white transition hover:opacity-90 dark:bg-white dark:text-black"
              >
                Done
              </button>
            </div>
          </div>,

          document.body
        )}
    </>
  );
}
