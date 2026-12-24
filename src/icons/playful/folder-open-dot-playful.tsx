import { useId, type SVGProps } from 'react'

export interface FolderOpenDotPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A juggler: the folder tosses the dot up, and before it is down another ball is on its way to the other side, and another; it keeps them all in the air over its open mouth, catches them and the last one lands back in its place.
const css = `
.la-folder-open-dot-playful { overflow: visible; }
.la-folder-open-dot-playful__fx-a, .la-folder-open-dot-playful__fx-b, .la-folder-open-dot-playful__fx-c { opacity: 0; }
.la-folder-open-dot-playful__dot, .la-folder-open-dot-playful__fx-a-ball, .la-folder-open-dot-playful__fx-b-ball, .la-folder-open-dot-playful__fx-c-ball { transform-box: view-box; transform-origin: 14px 15px; }
.la-folder-open-dot-playful:hover .la-folder-open-dot-playful__across, .la-folder-open-dot-playful.la-on .la-folder-open-dot-playful__across { animation: la-folder-open-dot-playful-across 1.2s both; }
.la-folder-open-dot-playful:hover .la-folder-open-dot-playful__dot, .la-folder-open-dot-playful.la-on .la-folder-open-dot-playful__dot { animation: la-folder-open-dot-playful-toss 1.2s both; }
.la-folder-open-dot-playful:hover .la-folder-open-dot-playful__fx-a, .la-folder-open-dot-playful.la-on .la-folder-open-dot-playful__fx-a { animation: la-folder-open-dot-playful-a 1.2s both; }
.la-folder-open-dot-playful:hover .la-folder-open-dot-playful__fx-a-ball, .la-folder-open-dot-playful.la-on .la-folder-open-dot-playful__fx-a-ball { animation: la-folder-open-dot-playful-a-ball 1.2s both; }
.la-folder-open-dot-playful:hover .la-folder-open-dot-playful__fx-b, .la-folder-open-dot-playful.la-on .la-folder-open-dot-playful__fx-b { animation: la-folder-open-dot-playful-b 1.2s both; }
.la-folder-open-dot-playful:hover .la-folder-open-dot-playful__fx-b-ball, .la-folder-open-dot-playful.la-on .la-folder-open-dot-playful__fx-b-ball { animation: la-folder-open-dot-playful-b-ball 1.2s both; }
.la-folder-open-dot-playful:hover .la-folder-open-dot-playful__fx-c, .la-folder-open-dot-playful.la-on .la-folder-open-dot-playful__fx-c { animation: la-folder-open-dot-playful-c 1.2s both; }
.la-folder-open-dot-playful:hover .la-folder-open-dot-playful__fx-c-ball, .la-folder-open-dot-playful.la-on .la-folder-open-dot-playful__fx-c-ball { animation: la-folder-open-dot-playful-c-ball 1.2s both; }
@keyframes la-folder-open-dot-playful-across {
  0%, 5% { transform: none; animation-timing-function: linear; }
  22% { transform: translateX(-3px); animation-timing-function: steps(1, end); }
  70% { transform: translateX(-.5px); animation-timing-function: linear; }
  90%, 100% { transform: none; }
}
@keyframes la-folder-open-dot-playful-toss {
  0% { transform: none; opacity: 1; animation-timing-function: ease-in-out; }
  5% { transform: translateY(1px) scale(1.1); opacity: 1; animation-timing-function: cubic-bezier(.15, .6, .4, 1); }
  22% { transform: translateY(-20px) scale(1.25); opacity: 1; animation-timing-function: steps(1, end); }
  22.1% { transform: translateY(-20px) scale(1.25); opacity: 0; animation-timing-function: steps(1, end); }
  70% { transform: translateY(-20px) scale(1.25); opacity: 1; animation-timing-function: cubic-bezier(.6, 0, .85, .4); }
  90% { transform: none; opacity: 1; }
  100% { transform: none; opacity: 1; }
}
@keyframes la-folder-open-dot-playful-a {
  0% { transform: translateX(-3px); opacity: 0; animation-timing-function: steps(1, end); }
  22% { transform: translateX(-3px); opacity: 1; animation-timing-function: linear; }
  39% { transform: translateX(-6px); opacity: 1; animation-timing-function: steps(1, end); }
  53% { transform: translateX(-1px); opacity: 1; animation-timing-function: linear; }
  70% { transform: translateX(-.5px); opacity: 1; animation-timing-function: steps(1, end); }
  70.1%, 100% { transform: translateX(-.5px); opacity: 0; }
}
@keyframes la-folder-open-dot-playful-a-ball {
  0%, 22% { transform: translateY(-20px) scale(1.25); animation-timing-function: cubic-bezier(.6, 0, .85, .4); }
  39%, 53% { transform: translateY(-3px) scale(1.25); animation-timing-function: cubic-bezier(.15, .6, .4, 1); }
  70%, 100% { transform: translateY(-20px) scale(1.25); }
}
@keyframes la-folder-open-dot-playful-b {
  0% { transform: translateX(-1.5px); opacity: 0; animation-timing-function: steps(1, end); }
  21% { transform: translateX(-1.5px); opacity: 1; animation-timing-function: linear; }
  55% { transform: translateX(4.5px); opacity: 1; animation-timing-function: steps(1, end); }
  55.1%, 100% { transform: translateX(4.5px); opacity: 0; }
}
@keyframes la-folder-open-dot-playful-b-ball {
  0%, 21% { transform: translateY(-3px) scale(1.25); animation-timing-function: cubic-bezier(.15, .6, .4, 1); }
  38% { transform: translateY(-20px) scale(1.25); animation-timing-function: cubic-bezier(.6, 0, .85, .4); }
  55%, 100% { transform: translateY(-3px) scale(1.25); }
}
@keyframes la-folder-open-dot-playful-c {
  0% { transform: translateX(-.5px); opacity: 0; animation-timing-function: steps(1, end); }
  37% { transform: translateX(-.5px); opacity: 1; animation-timing-function: linear; }
  71% { transform: translateX(-6.5px); opacity: 1; animation-timing-function: steps(1, end); }
  71.1%, 100% { transform: translateX(-6.5px); opacity: 0; }
}
@keyframes la-folder-open-dot-playful-c-ball {
  0%, 37% { transform: translateY(-3px) scale(1.25); animation-timing-function: cubic-bezier(.15, .6, .4, 1); }
  54% { transform: translateY(-20px) scale(1.25); animation-timing-function: cubic-bezier(.6, 0, .85, .4); }
  71%, 100% { transform: translateY(-3px) scale(1.25); }
}
@media (prefers-reduced-motion: reduce) { .la-folder-open-dot-playful .la-folder-open-dot-playful__across, .la-folder-open-dot-playful .la-folder-open-dot-playful__dot, .la-folder-open-dot-playful .la-folder-open-dot-playful__fx-a, .la-folder-open-dot-playful .la-folder-open-dot-playful__fx-a-ball, .la-folder-open-dot-playful .la-folder-open-dot-playful__fx-b, .la-folder-open-dot-playful .la-folder-open-dot-playful__fx-b-ball, .la-folder-open-dot-playful .la-folder-open-dot-playful__fx-c, .la-folder-open-dot-playful .la-folder-open-dot-playful__fx-c-ball { animation: none !important; } }
`

export function FolderOpenDotPlayfulIcon({ size = 24, animate, className, ...props }: FolderOpenDotPlayfulIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const behindId = `la-folder-open-dot-playful-behind-${uid}`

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
      className={`la-folder-open-dot-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={behindId} maskUnits="userSpaceOnUse" stroke="none" x="-14" y="-14" width="52" height="38">
          <rect x="-14" y="-14" width="52" height="23" fill="white" />
        </mask>
      </defs>
      <path d="m6 14 1.45-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.55 6a2 2 0 0 1-1.94 1.5H4a2 2 0 0 1-2-2V5c0-1.1.9-2 2-2h3.93a2 2 0 0 1 1.66.9l.82 1.2a2 2 0 0 0 1.66.9H18a2 2 0 0 1 2 2v2" />
      <g mask={`url(#${behindId})`} fill="currentColor">
        <g className="la-folder-open-dot-playful__fx-a">
          <circle className="la-folder-open-dot-playful__fx-a-ball" cx="14" cy="15" r="1" />
        </g>
        <g className="la-folder-open-dot-playful__fx-b">
          <circle className="la-folder-open-dot-playful__fx-b-ball" cx="14" cy="15" r="1" />
        </g>
        <g className="la-folder-open-dot-playful__fx-c">
          <circle className="la-folder-open-dot-playful__fx-c-ball" cx="14" cy="15" r="1" />
        </g>
      </g>
      <g className="la-folder-open-dot-playful__across">
        <circle className="la-folder-open-dot-playful__dot" cx="14" cy="15" r="1" />
      </g>
    </svg>
  )
}

export default FolderOpenDotPlayfulIcon
