import { useId, type SVGProps } from 'react'

export interface MailPenIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Written: with the flap open the pen reaches across and writes a line in the envelope, then goes home as the
// flap is slapped shut.
const css = `
.la-mail-pen__flap, .la-mail-pen__fx-raised { transform-box: view-box; transform-origin: 12px 7px; }
.la-mail-pen__fx-raised, .la-mail-pen__fx-mouth, .la-mail-pen__fx-line { opacity: 0; }
.la-mail-pen:hover .la-mail-pen__envelope, .la-mail-pen.la-on .la-mail-pen__envelope { animation: la-mail-pen-jolt 1.2s both; }
.la-mail-pen:hover .la-mail-pen__flap, .la-mail-pen.la-on .la-mail-pen__flap { animation: la-mail-pen-flap 1.2s both; }
.la-mail-pen:hover .la-mail-pen__fx-raised, .la-mail-pen.la-on .la-mail-pen__fx-raised { animation: la-mail-pen-raised 1.2s both; }
.la-mail-pen:hover .la-mail-pen__fx-mouth, .la-mail-pen.la-on .la-mail-pen__fx-mouth { animation: la-mail-pen-mouth 1.2s both; }
.la-mail-pen:hover .la-mail-pen__pen, .la-mail-pen.la-on .la-mail-pen__pen { animation: la-mail-pen-write 1.2s both; }
.la-mail-pen:hover .la-mail-pen__fx-line, .la-mail-pen.la-on .la-mail-pen__fx-line { animation: la-mail-pen-ink 1.2s both; }
@keyframes la-mail-pen-flap {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  13% { opacity: 1; transform: scaleY(.3); animation-timing-function: steps(1, end); }
  13.1% { opacity: 0; transform: scaleY(.3); animation-timing-function: steps(1, end); }
  69% { opacity: 1; transform: scaleY(.3); animation-timing-function: linear; }
  73%, 100% { opacity: 1; transform: none; }
}
@keyframes la-mail-pen-raised {
  0% { opacity: 0; transform: scaleY(.3); animation-timing-function: steps(1, end); }
  13.1% { opacity: 1; transform: scaleY(.3); animation-timing-function: cubic-bezier(.1, .5, .3, 1); }
  24%, 62% { opacity: 1; transform: scaleY(.95); animation-timing-function: cubic-bezier(.6, 0, .9, .6); }
  68.9% { opacity: 1; transform: scaleY(.3); animation-timing-function: steps(1, end); }
  69%, 100% { opacity: 0; transform: scaleY(.3); }
}
@keyframes la-mail-pen-mouth {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  13.1% { opacity: 1; animation-timing-function: steps(1, end); }
  69%, 100% { opacity: 0; }
}
@keyframes la-mail-pen-jolt {
  0%, 72% { transform: none; animation-timing-function: ease-out; }
  76% { transform: translateY(1.5px); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-mail-pen-write {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  22% { transform: translate(-7.6px, -6px); animation-timing-function: linear; }
  54% { transform: translate(-1.8px, -6px); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  74%, 100% { transform: none; }
}
@keyframes la-mail-pen-ink {
  0% { opacity: 0; stroke-dasharray: 1.05 2.2; stroke-dashoffset: .97; animation-timing-function: steps(1, end); }
  22% { opacity: 1; stroke-dasharray: 1.05 2.2; stroke-dashoffset: .97; animation-timing-function: linear; }
  54%, 64% { opacity: 1; stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  69%, 100% { opacity: 0; stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-mail-pen .la-mail-pen__envelope, .la-mail-pen .la-mail-pen__flap, .la-mail-pen .la-mail-pen__fx-raised, .la-mail-pen .la-mail-pen__fx-mouth, .la-mail-pen .la-mail-pen__pen, .la-mail-pen .la-mail-pen__fx-line { animation: none !important; } }
`

export function MailPenIcon({ size = 24, animate, className, ...props }: MailPenIconProps) {
  const id = `la-mail-pen-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-mail-pen${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-mouth`} maskUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36">
          <rect x="-6" y="-6" width="36" height="36" fill="#fff" stroke="none" />
          <rect className="la-mail-pen__fx-mouth" x="-6" y="-6" width="36" height="13" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-mail-pen__envelope">
        <g mask={`url(#${id}-mouth)`}>
          <path d="M22 10.38V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h6.25" />
        </g>
        <path className="la-mail-pen__flap" d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
        <path className="la-mail-pen__fx-raised" d="m22 7-8.991-5.727a2 2 0 0 0-2.009 0L2 7" />
        <path className="la-mail-pen__fx-line" pathLength={1} d="M6 15.5h6" />
      </g>
      <path className="la-mail-pen__pen" d="M15.363 17.634a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506l3.013-3.009a1 1 0 1 0-3.004-3.004z" />
    </svg>
  )
}

export default MailPenIcon
