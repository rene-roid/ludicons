import { useId, type SVGProps } from 'react'

export interface FileKeyIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Unlocked: two heavy bolts shoot out of the wall across the page, clack, clack; the key is wound back and turned hard over,
// and its bit throws the bolts back into the wall; the page is open, and the key swings home.
// The bolts are clipped at the inside of the wall they slide into.
const css = `
.la-file-key__key { transform-box: view-box; transform-origin: 4px 20px; }
.la-file-key__fx-bolt-1, .la-file-key__fx-bolt-2 { opacity: 0; }
.la-file-key:hover .la-file-key__key, .la-file-key.la-on .la-file-key__key { animation: la-file-key-turn 1.15s both; }
.la-file-key:hover .la-file-key__fx-bolt-1, .la-file-key.la-on .la-file-key__fx-bolt-1 { animation: la-file-key-bolt-1 1.15s both, la-file-key-show 1.15s both; }
.la-file-key:hover .la-file-key__fx-bolt-2, .la-file-key.la-on .la-file-key__fx-bolt-2 { animation: la-file-key-bolt-2 1.15s both, la-file-key-show 1.15s both; }
@keyframes la-file-key-show {
  0%, 2.9% { opacity: 0; }
  3%, 60% { opacity: 1; }
  60.1%, 100% { opacity: 0; }
}
@keyframes la-file-key-bolt-1 {
  0%, 3% { transform: translateX(12px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  13%, 43% { transform: none; animation-timing-function: cubic-bezier(.3, .4, .6, 1); }
  55%, 100% { transform: translateX(12px); }
}
@keyframes la-file-key-bolt-2 {
  0%, 12% { transform: translateX(12px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  22%, 45% { transform: none; animation-timing-function: cubic-bezier(.3, .4, .6, 1); }
  57%, 100% { transform: translateX(12px); }
}
@keyframes la-file-key-turn {
  0%, 22% { transform: none; animation-timing-function: ease-in-out; }
  34%, 37% { transform: rotate(-9deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  50%, 64% { transform: rotate(66deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  92%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-file-key .la-file-key__key, .la-file-key .la-file-key__fx-bolt-1, .la-file-key .la-file-key__fx-bolt-2 { animation: none !important; } }
`

export function FileKeyIcon({ size = 24, animate, className, ...props }: FileKeyIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '')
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
      className={`la-file-key${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-file-key-wall-${id}`}><path d="M0 0h19.5v24H0z" /></clipPath>
      </defs>
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <path d="M9.65 22H18a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v4" />
      <g clipPath={`url(#la-file-key-wall-${id})`} strokeWidth={3.4}>
        <path className="la-file-key__fx-bolt-1" d="M10.4 12.6h12" />
        <path className="la-file-key__fx-bolt-2" d="M10.4 17.7h12" />
      </g>
      <g className="la-file-key__key">
        <path d="M4 12v6" />
        <path d="M4 14h2" />
        <circle cx="4" cy="20" r="2" />
      </g>
    </svg>
  )
}

export default FileKeyIcon
