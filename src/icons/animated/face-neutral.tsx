import type { SVGProps } from 'react'

export interface FaceNeutralIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Not impressed: its eyelids drop to half mast and it looks slowly one way, then the other, where one
// eyebrow climbs in disbelief and its mouth screws up to the side. Hmm. Then it cannot be bothered any more.
const css = `
.la-face-neutral .la-face-neutral__fx-lids { opacity: 0; }
.la-face-neutral .la-face-neutral__fx-lids-r { transform-box: view-box; transform-origin: 13px 8.4px; }
.la-face-neutral .la-face-neutral__fx-lids-l { transform-box: view-box; transform-origin: 9px 8.4px; }
.la-face-neutral .la-face-neutral__mouth { transform-box: view-box; transform-origin: 12px 16px; }
.la-face-neutral:hover .la-face-neutral__eyes, .la-face-neutral.la-on .la-face-neutral__eyes { animation: la-face-neutral-eyes 1.25s steps(1, end) both; }
.la-face-neutral:hover .la-face-neutral__fx-lids, .la-face-neutral.la-on .la-face-neutral__fx-lids { animation: la-face-neutral-fx-lids 1.25s steps(1, end) both; }
.la-face-neutral:hover .la-face-neutral__fx-lids-pupil, .la-face-neutral.la-on .la-face-neutral__fx-lids-pupil { animation: la-face-neutral-fx-lids-pupil 1.25s both; }
.la-face-neutral:hover .la-face-neutral__fx-lids-r, .la-face-neutral.la-on .la-face-neutral__fx-lids-r { animation: la-face-neutral-fx-lids-r 1.25s both; }
.la-face-neutral:hover .la-face-neutral__fx-lids-l, .la-face-neutral.la-on .la-face-neutral__fx-lids-l { animation: la-face-neutral-fx-lids-l 1.25s both; }
.la-face-neutral:hover .la-face-neutral__mouth, .la-face-neutral.la-on .la-face-neutral__mouth { animation: la-face-neutral-mouth 1.25s both; }
@keyframes la-face-neutral-eyes {
  0% { opacity: 1; }
  7.2% { opacity: 0; }
  86.4%, 100% { opacity: 1; }
}
@keyframes la-face-neutral-fx-lids {
  0% { opacity: 0; }
  7.2% { opacity: 1; }
  86.4%, 100% { opacity: 0; }
}
@keyframes la-face-neutral-fx-lids-pupil {
  0% { transform: none; animation-timing-function: steps(1, end); }
  9.6% { transform: translateX(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  18.4% { transform: translateX(-1.3px); animation-timing-function: steps(1, end); }
  35.2% { transform: translateX(-1.3px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  47.2% { transform: translateX(1.3px); animation-timing-function: steps(1, end); }
  77.6% { transform: translateX(1.3px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  84.8%, 100% { transform: none; }
}
@keyframes la-face-neutral-fx-lids-r {
  0% { transform: translateY(-1px); animation-timing-function: steps(1, end); }
  7.2% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  13.6% { transform: none; animation-timing-function: steps(1, end); }
  44.8% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54.4% { transform: translate(-1px, -1.9px) rotate(-10deg); animation-timing-function: steps(1, end); }
  74.4% { transform: translate(-1px, -1.9px) rotate(-10deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  84.8%, 100% { transform: none; }
}
@keyframes la-face-neutral-fx-lids-l {
  0% { transform: translateY(-1px); animation-timing-function: steps(1, end); }
  7.2% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  13.6% { transform: none; animation-timing-function: steps(1, end); }
  44.8% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54.4% { transform: translateY(.8px); animation-timing-function: steps(1, end); }
  74.4% { transform: translateY(.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  84.8%, 100% { transform: none; }
}
@keyframes la-face-neutral-mouth {
  0% { transform: none; animation-timing-function: steps(1, end); }
  44.8% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56% { transform: translate(1.8px, -.6px) rotate(-18deg); animation-timing-function: steps(1, end); }
  74.4% { transform: translate(1.8px, -.6px) rotate(-18deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89.6%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-face-neutral .la-face-neutral__eyes, .la-face-neutral .la-face-neutral__fx-lids, .la-face-neutral .la-face-neutral__fx-lids-pupil, .la-face-neutral .la-face-neutral__fx-lids-r, .la-face-neutral .la-face-neutral__fx-lids-l, .la-face-neutral .la-face-neutral__mouth { animation: none !important; } }
`

export function FaceNeutralIcon({ size = 24, animate, className, ...props }: FaceNeutralIconProps) {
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
      className={`la-face-neutral${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-face-neutral__eyes">
        <path d="M15 10V9" />
        <path d="M9 10V9" />
      </g>
      <path className="la-face-neutral__mouth" d="M8 16h8" />
      <g className="la-face-neutral__fx-lids">
        <path className="la-face-neutral__fx-lids-l" d="M6.3 8.4h4.4" />
        <path className="la-face-neutral__fx-lids-r" d="M13.3 8.4h4.4" />
        <g className="la-face-neutral__fx-lids-pupil" fill="currentColor" stroke="none">
          <path className="la-face-neutral__fx-lids-pupil-art" d="M6.6 9h3.8v1.3a1.9 1.9 0 0 1-3.8 0z" />
          <circle className="la-face-neutral__fx-lids-pupil-art" cx="15.5" cy="10.3" r="1.9" />
        </g>
      </g>
      <circle cx="12" cy="12" r="10" />
    </svg>
  )
}

export default FaceNeutralIcon
