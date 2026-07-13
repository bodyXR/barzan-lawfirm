"use client";
import { useRef, type ReactNode, type MouseEvent } from "react";
import Link from "next/link";

interface RippleButtonProps {
  href: string;
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}

export default function RippleButton({
  href,
  children,
  className = "",
  onClick,
}: RippleButtonProps) {
  const spanRef = useRef<HTMLSpanElement>(null);

  function updateRipple(e: MouseEvent<HTMLAnchorElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    if (spanRef.current) {
      spanRef.current.style.left = `${x}px`;
      spanRef.current.style.top = `${y}px`;
    }
  }

  return (
    <Link
      href={href}
      onClick={onClick}
      onMouseEnter={updateRipple}
      onMouseLeave={updateRipple}
      className={`btn-outline-gold-ripple ${className}`}
    >
      <span ref={spanRef} aria-hidden="true" className="ripple-circle" />
      {children}
    </Link>
  );
}
