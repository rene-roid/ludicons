import type { SVGProps } from 'react'

export interface FolderCodeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Typing a tag: the brackets part, a text cursor blinks between them, then leans over and becomes the slash of </>, and the brackets close up again.
const css = `
.la-folder-code__fx-cursor { transform-box: view-box; transform-origin: 12px 13px; opacity: 0; }
.la-folder-code:hover .la-folder-code__left, .la-folder-code.la-on .la-folder-code__left { animation: la-folder-code-left 1.15s both; }
.la-folder-code:hover .la-folder-code__right, .la-folder-code.la-on .la-folder-code__right { animation: la-folder-code-right 1.15s both; }
.la-folder-code:hover .la-folder-code__fx-cursor, .la-folder-code.la-on .la-folder-code__fx-cursor { animation: la-folder-code-lean 1.15s both, la-folder-code-blink 1.15s steps(1, end) both; }
@keyframes la-folder-code-left {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  14%, 74% { transform: translateX(-3px); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-folder-code-right {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  14%, 74% { transform: translateX(3px); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-folder-code-lean {
  0%, 42% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  52%, 100% { transform: rotate(24deg); }
}
@keyframes la-folder-code-blink {
  0% { opacity: 0; }
  12% { opacity: 1; }
  23% { opacity: 0; }
  32% { opacity: 1; }
  76%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-folder-code .la-folder-code__left, .la-folder-code .la-folder-code__right, .la-folder-code .la-folder-code__fx-cursor { animation: none !important; } }
`

export function FolderCodeIcon({ size = 24, animate, className, ...props }: FolderCodeIconProps) {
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
      className={`la-folder-code${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2z" />
      <path className="la-folder-code__left" d="M10 10.5 8 13l2 2.5" />
      <path className="la-folder-code__right" d="m14 10.5 2 2.5-2 2.5" />
      <path className="la-folder-code__fx-cursor" d="M12 9.2v7.6" />
    </svg>
  )
}

export default FolderCodeIcon
