import Link from "next/link";
import type { ReactNode } from "react";
import styles from "@/styles/components/button-link.module.scss";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "dark" | "light" | "text";
  className?: string;
  arrowDirection?: "left" | "right";
};

export default function ButtonLink({
  href,
  children,
  variant = "dark",
  className = "",
  arrowDirection = "right",
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={`${styles.buttonLink} ${styles[variant]} ${className}`}
    >
      {children}
      {variant === "dark" || variant === "text" ? (
        <span
          aria-hidden="true"
          className={`${styles.arrow} ${arrowDirection === "left" ? styles.arrowLeft : ""}`}
        >
          {arrowDirection === "right" ? "→" : "←"}
        </span>
      ) : (
        ""
      )}
    </Link>
  );
}
