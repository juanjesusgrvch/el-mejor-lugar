export function ArtDecoMark({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 40 40"
      fill="none"
    >
      <path d="M20 1.5 38.5 20 20 38.5 1.5 20 20 1.5Z" stroke="currentColor" />
      <path d="M20 7 33 20 20 33 7 20 20 7Z" stroke="currentColor" />
      <path d="M20 7v26M7 20h26M11 11l18 18m0-18L11 29" stroke="currentColor" strokeWidth=".8" />
      <path d="m20 13 2.2 4.8L27 20l-4.8 2.2L20 27l-2.2-4.8L13 20l4.8-2.2L20 13Z" fill="currentColor" />
    </svg>
  );
}
