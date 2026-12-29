import type { PropsWithChildren } from "react";

type ArtDecoButtonProps = PropsWithChildren<{
  href: string;
  external?: boolean;
}>;

export function ArtDecoButton({ href, external = false, children }: ArtDecoButtonProps) {
  return (
    <a
      className="art-deco-button"
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
    >
      {children}
    </a>
  );
}
