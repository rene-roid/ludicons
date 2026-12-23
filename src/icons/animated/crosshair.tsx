import { useId, type SVGProps } from 'react'

export interface CrosshairIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// On the hunt: a target pops up in the sight and darts about, the four marks sliding round the ring after it; when it
// stops in the middle they clamp in on it and it flashes twice, locked on.
const css = `
.la-crosshair .la-crosshair__fx-target { opacity: 0; }
.la-crosshair .la-crosshair__fx-target { transform-box: view-box; transform-origin: 12px 12px; }
.la-crosshair:hover .la-crosshair__n, .la-crosshair.la-on .la-crosshair__n { animation: la-crosshair-run-n 1.3s both; }
.la-crosshair:hover .la-crosshair__s, .la-crosshair.la-on .la-crosshair__s { animation: la-crosshair-run-s 1.3s both; }
.la-crosshair:hover .la-crosshair__w, .la-crosshair.la-on .la-crosshair__w { animation: la-crosshair-run-w 1.3s both; }
.la-crosshair:hover .la-crosshair__e, .la-crosshair.la-on .la-crosshair__e { animation: la-crosshair-run-e 1.3s both; }
.la-crosshair:hover .la-crosshair__fx-target, .la-crosshair.la-on .la-crosshair__fx-target { animation: la-crosshair-target 1.3s both; }
@keyframes la-crosshair-run-n {
  0% { transform:none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  12%, 20% { transform:translate(-3.2px, -1.5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  29%, 37% { transform:translate(3.3px, -1.5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46%, 54% { transform:translate(-1.2px, -1.5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  61%, 63% { transform:translate(0px, -1.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  69%, 84% { transform:translate(0px, 1.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98%, 100% { transform:none; }
}
@keyframes la-crosshair-run-s {
  0% { transform:none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  12%, 20% { transform:translate(-3.2px, 1.5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  29%, 37% { transform:translate(3.3px, 1.5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46%, 54% { transform:translate(-1.2px, 1.5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  61%, 63% { transform:translate(0px, 1.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  69%, 84% { transform:translate(0px, -1.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98%, 100% { transform:none; }
}
@keyframes la-crosshair-run-w {
  0% { transform:none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  12%, 20% { transform:translate(-1.5px, -2.4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  29%, 37% { transform:translate(-1.5px, -1.4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46%, 54% { transform:translate(-1.5px, 3.2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  61%, 63% { transform:translate(-1.5px, 0px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  69%, 84% { transform:translate(1.5px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98%, 100% { transform:none; }
}
@keyframes la-crosshair-run-e {
  0% { transform:none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  12%, 20% { transform:translate(1.5px, -2.4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  29%, 37% { transform:translate(1.5px, -1.4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46%, 54% { transform:translate(1.5px, 3.2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  61%, 63% { transform:translate(1.5px, 0px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  69%, 84% { transform:translate(-1.5px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98%, 100% { transform:none; }
}
@keyframes la-crosshair-target {
  0% { opacity:0; transform:translate(-3.2px, -2.4px) scale(0.5); animation-timing-function: steps(1, end); }
  4% { opacity:1; transform:translate(-3.2px, -2.4px) scale(0.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  10%, 17% { opacity:1; transform:translate(-3.2px, -2.4px) scale(1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  26%, 34% { opacity:1; transform:translate(3.3px, -1.4px) scale(1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  43%, 51% { opacity:1; transform:translate(-1.2px, 3.2px) scale(1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  59%, 69% { opacity:1; transform:none; animation-timing-function: steps(1, end); }
  70% { opacity:1; transform:scale(1.2); animation-timing-function: steps(1, end); }
  74% { opacity:0; transform:scale(1.2); animation-timing-function: steps(1, end); }
  78% { opacity:1; transform:scale(1.2); animation-timing-function: steps(1, end); }
  85% { opacity:1; transform:scale(1.2); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  91.9% { opacity:1; transform:scale(.4); animation-timing-function: steps(1, end); }
  92% { opacity:0; transform:scale(.4); animation-timing-function: steps(1, end); }
  100% { opacity:0; transform:scale(.4); }
}
@media (prefers-reduced-motion: reduce) { .la-crosshair .la-crosshair__n, .la-crosshair .la-crosshair__s, .la-crosshair .la-crosshair__w, .la-crosshair .la-crosshair__e, .la-crosshair .la-crosshair__fx-target { animation: none !important; } }
`

export function CrosshairIcon({ size = 24, animate, className, ...props }: CrosshairIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-crosshair${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${uid}-sight`}>
          <circle cx="12" cy="12" r="11" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${uid}-sight)`}>
        <line className="la-crosshair__e" x1="22" x2="18" y1="12" y2="12" />
        <line className="la-crosshair__w" x1="6" x2="2" y1="12" y2="12" />
        <line className="la-crosshair__n" x1="12" x2="12" y1="6" y2="2" />
        <line className="la-crosshair__s" x1="12" x2="12" y1="22" y2="18" />
      </g>
      <circle cx="12" cy="12" r="10" />
      {/* the target */}
      <circle className="la-crosshair__fx-target" cx="12" cy="12" r="2.2" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default CrosshairIcon
