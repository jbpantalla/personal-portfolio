import type { ReactNode } from "react";
import { Container } from "./primitives";

/**
 * A page section as a node on the bus: the vertical trace that runs down the left margin.
 * The Header sets data-live on every section the page has reached, which lights its node and
 * its stretch of the bus. Without JavaScript the whole bus is lit (see globals.css).
 */
export function BoardSection({ id, children }: { id: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="bus-section relative py-24 sm:py-32">
      <div className="bus" aria-hidden="true">
        <span className="bus-line" />
        <span className="bus-line bus-on" />
        <svg width="34" height="18" fill="none" className="bus-node">
          <path d="M5 9h29" className="bus-branch" />
          <circle cx="5" cy="9" r="4" className="bus-pad" />
          <g className="bus-lit">
            <path d="M5 9h29" />
            <circle cx="5" cy="9" r="4" />
          </g>
        </svg>
      </div>
      <Container className="relative">{children}</Container>
    </section>
  );
}
