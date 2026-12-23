import type { SVGProps } from 'react'

export interface LayoutTemplateIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The template is filled in: content runs along the header, then rises in the wide block and in the narrow one until every slot is
// solid; it holds, then clears out in the same order and leaves the empty template.
const css = `
.la-layout-template .la-layout-template__fx-head, .la-layout-template .la-layout-template__fx-wide, .la-layout-template .la-layout-template__fx-narrow { opacity: 0; transform-box: fill-box; }
.la-layout-template .la-layout-template__fx-head { transform-origin: left; }
.la-layout-template .la-layout-template__fx-wide { transform-origin: bottom; }
.la-layout-template .la-layout-template__fx-narrow { transform-origin: bottom; }
.la-layout-template:hover .la-layout-template__fx-head, .la-layout-template.la-on .la-layout-template__fx-head { animation: la-layout-template-head 1.1s both; }
.la-layout-template:hover .la-layout-template__fx-wide, .la-layout-template.la-on .la-layout-template__fx-wide { animation: la-layout-template-wide 1.1s both; }
.la-layout-template:hover .la-layout-template__fx-narrow, .la-layout-template.la-on .la-layout-template__fx-narrow { animation: la-layout-template-narrow 1.1s both; }
@keyframes la-layout-template-head {
  0% { opacity: 1; transform: scaleX(0); transform-origin: left; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  22% { opacity: 1; transform: none; transform-origin: left; animation-timing-function: steps(1, end); }
  56% { opacity: 1; transform: none; transform-origin: right; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  73%, 100% { opacity: 1; transform: scaleX(0); transform-origin: right; }
}
@keyframes la-layout-template-wide {
  0%, 18% { opacity: 1; transform: scaleY(0); transform-origin: bottom; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  34% { opacity: 1; transform: none; transform-origin: bottom; animation-timing-function: steps(1, end); }
  65% { opacity: 1; transform: none; transform-origin: top; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  80%, 100% { opacity: 1; transform: scaleY(0); transform-origin: top; }
}
@keyframes la-layout-template-narrow {
  0%, 29% { opacity: 1; transform: scaleY(0); transform-origin: bottom; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  44% { opacity: 1; transform: none; transform-origin: bottom; animation-timing-function: steps(1, end); }
  74% { opacity: 1; transform: none; transform-origin: top; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  90%, 100% { opacity: 1; transform: scaleY(0); transform-origin: top; }
}
@media (prefers-reduced-motion: reduce) { .la-layout-template .la-layout-template__fx-head, .la-layout-template .la-layout-template__fx-wide, .la-layout-template .la-layout-template__fx-narrow { animation: none !important; } }
`

export function LayoutTemplateIcon({ size = 24, animate, className, ...props }: LayoutTemplateIconProps) {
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
      className={`la-layout-template${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect className="la-layout-template__fx-head" x="3" y="3" width="18" height="7" fill="currentColor" stroke="none" />
      <rect className="la-layout-template__fx-wide" x="3" y="14" width="9" height="7" fill="currentColor" stroke="none" />
      <rect className="la-layout-template__fx-narrow" x="16" y="14" width="5" height="7" fill="currentColor" stroke="none" />
      <rect width="18" height="7" x="3" y="3" rx="1" />
      <rect width="9" height="7" x="3" y="14" rx="1" />
      <rect width="5" height="7" x="16" y="14" rx="1" />
    </svg>
  )
}

export default LayoutTemplateIcon
