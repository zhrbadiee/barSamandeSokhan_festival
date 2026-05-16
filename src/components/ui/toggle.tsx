"use client";

import React from "react";

type ToggleProps = {
  enabled: boolean;
  onChange: (value: boolean) => void;
  size?: "sm" | "md";
};

export default function Toggle({ enabled, onChange, size = "md" }: ToggleProps) {
  const width = size === "sm" ? "w-10" : "w-12";
  const height = size === "sm" ? "h-5" : "h-6";
  const knobSize = size === "sm" ? "h-4 w-4" : "h-5 w-5";
  const translateX = size === "sm" ? "translate-x-5" : "translate-x-6";

  return (
    <button
      type="button"
      onClick={() => onChange(!enabled)}
      className={`relative inline-flex ${height} ${width} items-center rounded-full transition-colors duration-300 ${
        enabled ? "bg-primary" : "bg-gray-300"
      }`}
    >
      <span
        className={`absolute left-1 top-0.5 ${knobSize} transform rounded-full bg-white shadow-md transition-all duration-300 ${
          enabled ? translateX : ""
        }`}
      />
    </button>
  );
}
