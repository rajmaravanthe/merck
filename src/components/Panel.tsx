import React from "react";

export type PanelPadding = "none" | "sm" | "md" | "lg";
export type PanelMargin = "none" | "sm" | "md" | "lg";

interface PanelProps {
  children: React.ReactNode;
  padding?: PanelPadding;
  margin?: PanelMargin;
  className?: string;
  title?: string;
  titleClassName?: string;
}

const paddingStyles: Record<PanelPadding, string> = {
  none: "",
  sm: "p-3",
  md: "p-4",
  lg: "p-6",
};

const marginStyles: Record<PanelMargin, string> = {
  none: "",
  sm: "mb-2",
  md: "mb-3",
  lg: "mb-6",
};

/**
 * Reusable Panel component for consistent white card styling
 * Replaces the common pattern: bg-white rounded-lg shadow-md
 */
const Panel = React.memo(function Panel({
  children,
  padding = "md",
  margin = "md",
  className = "",
  title,
  titleClassName = "text-base font-semibold text-gray-900 mb-2",
}: PanelProps) {
  return (
    <div
      className={`bg-white rounded-lg shadow-md ${paddingStyles[padding]} ${marginStyles[margin]} ${className}`}
    >
      {title && <h3 className={titleClassName}>{title}</h3>}
      {children}
    </div>
  );
});

export default Panel;
