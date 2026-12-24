import { useId, type SVGProps } from 'react'

export interface CamcorderOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Recording cut: the slash pulls back along itself and the camcorder heals behind it (each gap closes as the tip
// passes); meanwhile it does what camcorder does: a cassette pops up out of the slot in the top of the body, hangs a
// moment and slides back down into it, and the moment it is in the record light comes on, off, on; while it is on
// the second time the slash strikes back across it and the light dies at once.
const css = `
.la-camcorder-off .la-camcorder-off__fx-tape, .la-camcorder-off .la-camcorder-off__fx-rec, .la-camcorder-off .la-camcorder-off__fx-ring-t, .la-camcorder-off .la-camcorder-off__fx-ring-r, .la-camcorder-off .la-camcorder-off__fx-lens, .la-camcorder-off .la-camcorder-off__fx-base { opacity: 0; }
.la-camcorder-off:hover .la-camcorder-off__fx-tape, .la-camcorder-off.la-on .la-camcorder-off__fx-tape { animation: la-camcorder-off-tape 1.1s both, la-camcorder-off-tape-on 1.1s steps(1, end) both; }
.la-camcorder-off:hover .la-camcorder-off__fx-rec, .la-camcorder-off.la-on .la-camcorder-off__fx-rec { animation: la-camcorder-off-rec 1.1s steps(1, end) both; }
.la-camcorder-off:hover .la-camcorder-off__fx-base, .la-camcorder-off.la-on .la-camcorder-off__fx-base { animation: la-camcorder-off-base 1.1s steps(1, end) both; }
.la-camcorder-off:hover .la-camcorder-off__fx-ring-r, .la-camcorder-off.la-on .la-camcorder-off__fx-ring-r { animation: la-camcorder-off-ring-r 1.1s steps(1, end) both; }
.la-camcorder-off:hover .la-camcorder-off__fx-lens, .la-camcorder-off.la-on .la-camcorder-off__fx-lens { animation: la-camcorder-off-fx-lens 1.1s steps(1, end) both; }
.la-camcorder-off:hover .la-camcorder-off__fx-ring-t, .la-camcorder-off.la-on .la-camcorder-off__fx-ring-t { animation: la-camcorder-off-ring-t 1.1s steps(1, end) both; }
.la-camcorder-off:hover .la-camcorder-off__slash, .la-camcorder-off.la-on .la-camcorder-off__slash { animation: la-camcorder-off-slash 1.1s both; }
@keyframes la-camcorder-off-slash {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  15.45% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: .98; animation-timing-function: steps(1, end); }
  15.55% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: steps(1, end); }
  74.55% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: .98; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  81.82% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  81.9%, 100% { stroke-dasharray: none; stroke-dashoffset: 0; }
}
@keyframes la-camcorder-off-base {
  0% { opacity: 0; }
  9.55% { opacity: 1; }
  81.19%, 100% { opacity: 0; }
}
@keyframes la-camcorder-off-ring-r {
  0% { opacity: 0; }
  11.21% { opacity: 1; }
  80.61%, 100% { opacity: 0; }
}
@keyframes la-camcorder-off-fx-lens {
  0% { opacity: 0; }
  13.16% { opacity: 1; }
  79.37%, 100% { opacity: 0; }
}
@keyframes la-camcorder-off-ring-t {
  0% { opacity: 0; }
  14.86% { opacity: 1; }
  77.15%, 100% { opacity: 0; }
}
@keyframes la-camcorder-off-tape {
  0%, 11.82% { transform: translateY(6.2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20.91%, 27.27% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .8, .6); }
  38.18%, 100% { transform: translateY(6.2px); }
}
@keyframes la-camcorder-off-tape-on {
  0% { opacity: 0; }
  11.82% { opacity: 1; }
  38.64%, 100% { opacity: 0; }
}
@keyframes la-camcorder-off-rec {
  0% { opacity: 0; }
  38.18% { opacity: 1; }
  54.55% { opacity: 0; }
  67.27% { opacity: 1; }
  81.82%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-camcorder-off .la-camcorder-off__fx-tape, .la-camcorder-off .la-camcorder-off__fx-rec, .la-camcorder-off .la-camcorder-off__fx-base, .la-camcorder-off .la-camcorder-off__fx-ring-r, .la-camcorder-off .la-camcorder-off__fx-lens, .la-camcorder-off .la-camcorder-off__fx-ring-t, .la-camcorder-off .la-camcorder-off__slash { animation: none !important; } }
`

export function CamcorderOffIcon({ size = 24, animate, className, ...props }: CamcorderOffIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const slotId = `la-camcorder-off-slot-${uid}`
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`la-camcorder-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        {/* the tape is hidden behind the body, so it rises out of the slot in its top edge */}
        <mask id={slotId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path d="M13 8h7a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-7z" fill="#000" stroke="#000" strokeWidth={2} />
        </mask>
      </defs>
      <g>
        <g>
          <path d="M10 10a2 2 0 1 1-2-2" />
          <path d="M10.002 4.344A6 6 0 0 1 13.659 8H20a2 2 0 0 1 2 2v4a2 2 0 0 1-.767 1.575" />
          <path d="M12 14.472V18a2 2 0 0 1-2 2H5.914a2 2 0 0 1-2-2v-3.606" />
          <path d="M12 16h4" />
          <path d="M13.123 13.123a6 6 0 1 1-8.246-8.246" />
          {/* stand-ins that heal the cuts while the slash is away */}
          <path className="la-camcorder-off__fx-ring-t" d="M4.877 4.877A6 6 0 0 1 10.002 4.344" />
          <path className="la-camcorder-off__fx-ring-r" d="M13.659 8A6 6 0 0 1 13.123 13.123" />
          <path className="la-camcorder-off__fx-lens" d="M8 8a2 2 0 0 1 2 2" />
          <path className="la-camcorder-off__fx-base" d="M16 16h4a2 2 0 0 0 1.233-.425" />
          {/* the cassette, with its two reel holes */}
          <g mask={`url(#${slotId})`}>
            <path className="la-camcorder-off__fx-tape" fill="currentColor" stroke="none" fillRule="evenodd" d="M15.9 2h5.5a1 1 0 0 1 1 1v6h-7.5V3a1 1 0 0 1 1-1zM17.05 3.3a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 1 0 0-2.2zM20.25 3.3a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 1 0 0-2.2z" />
          </g>
          {/* the record light, in the body */}
          <circle className="la-camcorder-off__fx-rec" cx="17.8" cy="12" r="2" fill="currentColor" stroke="none" />
        </g>
        <path className="la-camcorder-off__slash" pathLength={1} d="m2 2 20 20" />
      </g>
    </svg>
  )
}

export default CamcorderOffIcon
