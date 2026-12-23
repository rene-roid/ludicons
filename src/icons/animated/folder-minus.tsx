import type { SVGProps } from 'react'

export interface FolderMinusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Two fewer: the minus fans out into a pile of three, the top one is whisked up out of the folder, then the bottom one after it, each tugging the folder up as it leaves, until just one is left.
const css = `
.la-folder-minus { overflow: visible; }
.la-folder-minus__fx-1, .la-folder-minus__fx-2 { transform-box: view-box; transform-origin: 12px 13px; opacity: 0; }
.la-folder-minus:hover .la-folder-minus__fx-1, .la-folder-minus.la-on .la-folder-minus__fx-1 { animation: la-folder-minus-take-1 1.1s both; }
.la-folder-minus:hover .la-folder-minus__fx-2, .la-folder-minus.la-on .la-folder-minus__fx-2 { animation: la-folder-minus-take-2 1.1s both; }
.la-folder-minus:hover .la-folder-minus__folder, .la-folder-minus.la-on .la-folder-minus__folder { animation: la-folder-minus-tug 1.1s both; }
@keyframes la-folder-minus-take-1 {
  0% { transform: none; opacity: 0; animation-timing-function: steps(1, end); }
  0.1% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18%, 26% { transform: translateY(-3.5px); opacity: 1; animation-timing-function: cubic-bezier(.6, 0, .3, 1); }
  50% { transform: translateY(-14px); opacity: 1; animation-timing-function: ease-in; }
  58% { transform: translateY(-17px) scale(.2); opacity: 1; animation-timing-function: steps(1, end); }
  59%, 100% { transform: translateY(-17px) scale(.2); opacity: 0; }
}
@keyframes la-folder-minus-take-2 {
  0% { transform: none; opacity: 0; animation-timing-function: steps(1, end); }
  0.1% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18%, 50% { transform: translateY(3.5px); opacity: 1; animation-timing-function: cubic-bezier(.6, 0, .3, 1); }
  74% { transform: translateY(-14px); opacity: 1; animation-timing-function: ease-in; }
  82% { transform: translateY(-17px) scale(.2); opacity: 1; animation-timing-function: steps(1, end); }
  83%, 100% { transform: translateY(-17px) scale(.2); opacity: 0; }
}
@keyframes la-folder-minus-tug {
  0%, 34% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  41% { transform: translateY(-1.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  49% { transform: none; animation-timing-function: linear; }
  60% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  67% { transform: translateY(-1.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  75%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-folder-minus .la-folder-minus__fx-1, .la-folder-minus .la-folder-minus__fx-2, .la-folder-minus .la-folder-minus__folder { animation: none !important; } }
`

export function FolderMinusIcon({ size = 24, animate, className, ...props }: FolderMinusIconProps) {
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
      className={`la-folder-minus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-folder-minus__folder">
        <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
        <path d="M9 13h6" />
        <path className="la-folder-minus__fx-1" d="M9 13h6" />
        <path className="la-folder-minus__fx-2" d="M9 13h6" />
      </g>
    </svg>
  )
}

export default FolderMinusIcon
