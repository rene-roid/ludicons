import type { SVGProps } from 'react'

export interface FolderRootPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Everything grows from the root: the node is a seed, it swells solid and strikes root to both sides, a shoot breaks out through the top of the folder and opens two big leaves, then the plant draws back into its seed.
const css = `
.la-folder-root-playful { overflow: visible; }
.la-folder-root-playful__fx-root, .la-folder-root-playful__fx-shoot, .la-folder-root-playful__fx-leaf-l, .la-folder-root-playful__fx-leaf-r { opacity: 0; }
.la-folder-root-playful__fx-leaf-l, .la-folder-root-playful__fx-leaf-r { transform-box: view-box; transform-origin: 12px 1px; }
.la-folder-root-playful__seed { transform-box: view-box; transform-origin: 12px 13px; }
.la-folder-root-playful:hover .la-folder-root-playful__seed, .la-folder-root-playful.la-on .la-folder-root-playful__seed { animation: la-folder-root-playful-swell 1.2s both; }
.la-folder-root-playful:hover .la-folder-root-playful__fx-root, .la-folder-root-playful.la-on .la-folder-root-playful__fx-root { animation: la-folder-root-playful-root 1.2s both; }
.la-folder-root-playful:hover .la-folder-root-playful__fx-shoot, .la-folder-root-playful.la-on .la-folder-root-playful__fx-shoot { animation: la-folder-root-playful-shoot 1.2s both; }
.la-folder-root-playful:hover .la-folder-root-playful__fx-leaf-l, .la-folder-root-playful.la-on .la-folder-root-playful__fx-leaf-l { animation: la-folder-root-playful-leaf-l 1.2s both; }
.la-folder-root-playful:hover .la-folder-root-playful__fx-leaf-r, .la-folder-root-playful.la-on .la-folder-root-playful__fx-leaf-r { animation: la-folder-root-playful-leaf-r 1.2s both; }
@keyframes la-folder-root-playful-swell {
  0% { transform: none; fill: transparent; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  10%, 86% { transform: scale(1.15); fill: currentColor; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  100% { transform: none; fill: transparent; }
}
@keyframes la-folder-root-playful-root {
  0% { opacity: 0;stroke-dasharray: 0 40; animation-timing-function: steps(1, end); }
  9% { opacity: 1;stroke-dasharray: 0 40; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  28%, 70% { opacity: 1;stroke-dasharray: 7 40; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  88% { opacity: 1;stroke-dasharray: 0 40; animation-timing-function: steps(1, end); }
  88.1%, 100% { opacity: 0;stroke-dasharray: 0 40; }
}
@keyframes la-folder-root-playful-shoot {
  0% { opacity: 0;stroke-dasharray: 0 40; animation-timing-function: steps(1, end); }
  22% { opacity: 1;stroke-dasharray: 0 40; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  44%, 70% { opacity: 1;stroke-dasharray: 11.5 40; animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  90% { opacity: 1;stroke-dasharray: 0 40; animation-timing-function: steps(1, end); }
  90.1%, 100% { opacity: 0;stroke-dasharray: 0 40; }
}
@keyframes la-folder-root-playful-leaf-l {
  0% { transform: rotate(35deg) scale(.1); opacity: 0; animation-timing-function: steps(1, end); }
  38% { transform: rotate(35deg) scale(.1); opacity: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52%, 68% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  76% { transform: rotate(35deg) scale(.1); opacity: 1; animation-timing-function: steps(1, end); }
  76.1%, 100% { transform: rotate(35deg) scale(.1); opacity: 0; }
}
@keyframes la-folder-root-playful-leaf-r {
  0% { transform: rotate(-35deg) scale(.1); opacity: 0; animation-timing-function: steps(1, end); }
  44% { transform: rotate(-35deg) scale(.1); opacity: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  58%, 68% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  76% { transform: rotate(-35deg) scale(.1); opacity: 1; animation-timing-function: steps(1, end); }
  76.1%, 100% { transform: rotate(-35deg) scale(.1); opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-folder-root-playful .la-folder-root-playful__seed, .la-folder-root-playful .la-folder-root-playful__fx-root, .la-folder-root-playful .la-folder-root-playful__fx-shoot, .la-folder-root-playful .la-folder-root-playful__fx-leaf-l, .la-folder-root-playful .la-folder-root-playful__fx-leaf-r { animation: none !important; } }
`

export function FolderRootPlayfulIcon({ size = 24, animate, className, ...props }: FolderRootPlayfulIconProps) {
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
      className={`la-folder-root-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2" />
      <path className="la-folder-root-playful__fx-root" d="M11 14.5 6.8 20" />
      <path className="la-folder-root-playful__fx-root" d="M13 14.5l4.2 5.5" />
      <path d="M12 15v5" />
      <path className="la-folder-root-playful__fx-shoot" d="M12 11.5V0" />
      <path className="la-folder-root-playful__fx-leaf-l" d="M12 1C6.8 1.4 4.6-1.4 4.8-4.8 9-5 11.8-3 12 1Z" fill="currentColor" stroke="none" />
      <path className="la-folder-root-playful__fx-leaf-r" d="M12 1C17.2 1.4 19.4-1.4 19.2-4.8 15-5 12.2-3 12 1Z" fill="currentColor" stroke="none" />
      <circle className="la-folder-root-playful__seed" cx="12" cy="13" r="2" />
    </svg>
  )
}

export default FolderRootPlayfulIcon
