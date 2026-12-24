/**
 * Decoration for a `.board` panel: a pad in each corner and, with `trace`, a trace that runs
 * around the border while the panel is hovered or holds keyboard focus. Render it as the last child.
 */
export function BoardFrame({ trace }: { trace?: boolean }) {
  return (
    <>
      <span className="board-pads" aria-hidden="true" />
      {trace && (
        <>
          <span className="board-pads board-pads-lit" aria-hidden="true" />
          <svg className="board-trace" fill="none" aria-hidden="true">
            <rect x="0" y="0" width="100%" height="100%" rx="4" pathLength="100" />
          </svg>
        </>
      )}
    </>
  );
}
