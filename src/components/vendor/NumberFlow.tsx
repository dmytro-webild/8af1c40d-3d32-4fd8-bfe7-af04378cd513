import React from "react";

export interface NumberFlowProps {
  value: number;
  format?: Intl.NumberFormatOptions;
  className?: string;
  prefix?: string;
  suffix?: string;
}

export default function NumberFlow({
  value,
  format = {},
  className = "",
  prefix = "",
  suffix = "",
}: NumberFlowProps) {
  const formatted = value.toLocaleString("en-US", format);
  return (
    <span className={className}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}
