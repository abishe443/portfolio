import { memo } from "react";

// Render the accessible phrase once. Only the visual copy is split.
export const Words = memo(function Words({ children }: { children: string }) {
  return (
    <>
      <span className="sr-only select-none">{children}</span>
      <span aria-hidden="true">
        {children.split(/(\s+)/).map((word, i) =>
          i % 2 ? (
            word
          ) : (
            <span key={i} data-word="">
              {word}
            </span>
          ),
        )}
      </span>
    </>
  );
});
