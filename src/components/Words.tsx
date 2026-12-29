import { memo } from "react";

// Render each phrase once so crawlers and screen readers never see duplicate heading text,
// while preserving per-word hover lift via [data-word].
export const Words = memo(function Words({ children }: { children: string }) {
  return (
    <>
      {children.split(/(\s+)/).map((word, i) =>
        i % 2 ? (
          word
        ) : (
          <span key={i} data-word="">
            {word}
          </span>
        ),
      )}
    </>
  );
});
