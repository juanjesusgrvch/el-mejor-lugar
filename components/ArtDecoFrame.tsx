import type { PropsWithChildren } from "react";

export function ArtDecoFrame({
  children,
  className = "",
}: PropsWithChildren<{ className?: string }>) {
  return (
    <div className={`art-deco-frame ${className}`}>
      {children}
      <span className="art-deco-corners" aria-hidden="true" />
    </div>
  );
}
