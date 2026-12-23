import type { SVGProps } from 'react'

export interface TagIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Hanging by its hole: let go, the tag drops and swings to and fro on its string, and comes back up to rest.
// (It hangs a hair smaller and lower, so its corners clear the frame.)
const css = `
.la-tag__tag { transform-box: view-box; transform-origin: 7.5px 7.5px; }
.la-tag:hover .la-tag__tag, .la-tag.la-on .la-tag__tag { animation: la-tag-swing 1.2s ease-in-out both; }
@keyframes la-tag-swing {
  0%, 100% { transform: none; }
  30% { transform: translate(.4px, .25px) rotate(43deg) scale(.955); }
  54% { transform: rotate(3deg); }
  76% { transform: translate(.4px, .25px) rotate(24deg) scale(.955); }
}
@media (prefers-reduced-motion: reduce) { .la-tag .la-tag__tag { animation: none !important; } }
`

export function TagIcon({ size = 24, animate, className, ...props }: TagIconProps) {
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
      className={`la-tag${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-tag__tag">
        <path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z" />
        <circle cx="7.5" cy="7.5" r=".5" fill="currentColor" />
      </g>
    </svg>
  )
}

export default TagIcon
