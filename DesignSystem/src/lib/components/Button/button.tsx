import React from "react";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "danger";
  size?: "sm" | "md" | "lg";
}

export const Button: React.FC<ButtonProps> = ({
  variant = "primary",
  size = "md",
  children,
  style,
  ...props
}) => {
  const baseStyle: React.CSSProperties = {
    borderRadius: "6px",
    border: "none",
    cursor: "pointer",
    fontWeight: 600,
    backgroundColor:
      variant === "primary"
        ? "#2563eb"
        : variant === "danger"
          ? "#dc2626"
          : "#e5e7eb",
    color: variant === "secondary" ? "#1f2937" : "#ffffff",
    padding:
      size === "sm" ? "6px 12px" : size === "lg" ? "12px 24px" : "8px 16px",
    ...style,
  };

  return (
    <button style={baseStyle} {...props}>
      {children}
    </button>
  );
};
