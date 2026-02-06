"use client";

import React from "react";

type Props = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: keyof JSX.IntrinsicElements;
};

// Lightweight placeholder: keeps API-compatible props without animation dependencies.
export default function ScrollReveal({ children, className, as, delay }: Props) {
  const Tag: any = as ?? "div";
  return (
    <Tag className={className} data-delay={delay ?? 0}>
      {children}
    </Tag>
  );
}
