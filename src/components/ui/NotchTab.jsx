// One SVG path: flat top edge, concave curved shoulders, straight sides, rounded bottom corners.
const R = 44; // shoulder radius
const r = 28; // bottom corner radius
const W = 680;
const H = 64;
const D = `M0 -1 H${W} V0 A${R} ${R} 0 0 0 ${W - R} ${R} V${H - r} A${r} ${r} 0 0 1 ${W - R - r} ${H} H${R + r} A${r} ${r} 0 0 1 ${R} ${H - r} V${R} A${R} ${R} 0 0 0 0 0 Z`;

/** Light tab that hangs from the top edge of a dark section. Fills with the page background so it blends into the section above. */
export function NotchTab() {
  return (
    <svg
      viewBox={`0 -1 ${W} ${H + 1}`}
      className="mx-auto block h-auto w-[min(100%,680px)]"
      style={{ marginTop: -1 }}
      aria-hidden="true"
      focusable="false"
    >
      <path d={D} fill="var(--background)" />
    </svg>
  );
}
