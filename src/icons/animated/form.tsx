import type { SVGProps } from 'react'

export interface FormIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A form being filled in, row by row: the first label runs out and its field fills from left to right, then the
// second; both are sent off together and the fields are empty again.
const css = `
.la-form .la-form__fx-value1, .la-form .la-form__fx-value2 { opacity: 0; }
.la-form:hover .la-form__label1, .la-form.la-on .la-form__label1 { animation: la-form-label1 .98s both; }
.la-form:hover .la-form__fx-value1, .la-form.la-on .la-form__fx-value1 { animation: la-form-value1 .98s both; }
.la-form:hover .la-form__label2, .la-form.la-on .la-form__label2 { animation: la-form-label2 .98s both; }
.la-form:hover .la-form__fx-value2, .la-form.la-on .la-form__fx-value2 { animation: la-form-value2 .98s both; }
@keyframes la-form-label1 {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  12.24%, 10.2% { stroke-dasharray: .3 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  22.45%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-form-value1 {
  0% { opacity: 0; stroke-dasharray: .001 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  18.37% { opacity: 1; stroke-dasharray: .001 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  36.73%, 75.51% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  93.88% { opacity: 1; stroke-dasharray: .001 2; stroke-dashoffset: -1.02; animation-timing-function: steps(1, end); }
  94.29%, 100% { opacity: 0; stroke-dasharray: .001 2; stroke-dashoffset: -1.02; }
}
@keyframes la-form-label2 {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  12.24%, 36.73% { stroke-dasharray: .3 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48.98%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-form-value2 {
  0% { opacity: 0; stroke-dasharray: .001 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  44.9% { opacity: 1; stroke-dasharray: .001 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  63.27%, 75.51% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  93.88% { opacity: 1; stroke-dasharray: .001 2; stroke-dashoffset: -1.02; animation-timing-function: steps(1, end); }
  94.29%, 100% { opacity: 0; stroke-dasharray: .001 2; stroke-dashoffset: -1.02; }
}
@media (prefers-reduced-motion: reduce) { .la-form .la-form__label1, .la-form .la-form__fx-value1, .la-form .la-form__label2, .la-form .la-form__fx-value2 { animation: none !important; } }
`

export function FormIcon({ size = 24, animate, className, ...props }: FormIconProps) {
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
      className={`la-form${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-form__fx-value1" pathLength={1} strokeWidth={3} d="M6 8h12" />
      <path className="la-form__fx-value2" pathLength={1} strokeWidth={3} d="M6 20h12" />
      <rect x="4" y="18" width="16" height="4" rx="1" />
      <rect x="4" y="6" width="16" height="4" rx="1" />
      <path className="la-form__label1" pathLength={1} d="M4 2h10" />
      <path className="la-form__label2" pathLength={1} d="M4 14h6" />
    </svg>
  )
}

export default FormIcon
