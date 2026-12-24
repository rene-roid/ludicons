import { type SVGProps, useId } from 'react'

export interface VirusOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Stopped: the slash pulls out and the virus turns and starts to multiply as in virus; the slash is drawn across it,
// it stands still and the specks join up again.
const css = `
.la-virus-off .la-virus-off__shell { transform-box: view-box; transform-origin: 12px 12px; }
.la-virus-off .la-virus-off__fx-a, .la-virus-off .la-virus-off__fx-b, .la-virus-off .la-virus-off__fx-c, .la-virus-off .la-virus-off__fx-d, .la-virus-off .la-virus-off__fx-whole { opacity: 0; }
.la-virus-off:hover .la-virus-off__a, .la-virus-off.la-on .la-virus-off__a { animation: la-virus-off-a 0.83s both; }
.la-virus-off:hover .la-virus-off__b, .la-virus-off.la-on .la-virus-off__b { animation: la-virus-off-b 0.83s both; }
.la-virus-off:hover .la-virus-off__c, .la-virus-off.la-on .la-virus-off__c { animation: la-virus-off-c 0.83s both; }
.la-virus-off:hover .la-virus-off__fx-a, .la-virus-off.la-on .la-virus-off__fx-a { animation: la-virus-off-fx-a 0.83s both; }
.la-virus-off:hover .la-virus-off__fx-b, .la-virus-off.la-on .la-virus-off__fx-b { animation: la-virus-off-fx-b 0.83s both; }
.la-virus-off:hover .la-virus-off__fx-c, .la-virus-off.la-on .la-virus-off__fx-c { animation: la-virus-off-fx-c 0.83s both; }
.la-virus-off:hover .la-virus-off__fx-d, .la-virus-off.la-on .la-virus-off__fx-d { animation: la-virus-off-fx-d 0.83s both; }
.la-virus-off:hover .la-virus-off__cut, .la-virus-off.la-on .la-virus-off__cut { animation: la-virus-off-cut 0.83s both; }
.la-virus-off:hover .la-virus-off__slash, .la-virus-off.la-on .la-virus-off__slash { animation: la-virus-off-slash 0.83s both; }
.la-virus-off:hover .la-virus-off__parts, .la-virus-off.la-on .la-virus-off__parts { animation: la-virus-off-parts 0.83s both; }
.la-virus-off:hover .la-virus-off__fx-whole, .la-virus-off.la-on .la-virus-off__fx-whole { animation: la-virus-off-fx-whole 0.83s both; }
.la-virus-off:hover .la-virus-off__shell, .la-virus-off.la-on .la-virus-off__shell { animation: la-virus-off-shell 0.83s both; }
@keyframes la-virus-off-a {
  0%, 19.28% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  48.19%, 56.63% { transform: translate(0px, 0.71px); stroke-width: 2.6px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  91.57%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-virus-off-b {
  0%, 19.28% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  48.19%, 56.63% { transform: translate(1.99px, -1.7px); stroke-width: 2.6px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  91.57%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-virus-off-c {
  0%, 19.28% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  48.19%, 56.63% { transform: translate(-0.2px, 1.85px); stroke-width: 2.6px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  91.57%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-virus-off-fx-a {
  0% { opacity: 0; transform: none; stroke-width: 2px; animation-timing-function: steps(1, end); }
  19.28% { opacity: 1; transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  48.19%, 56.63% { opacity: 1; transform: translate(3.2px, -1.14px); stroke-width: 2.6px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  91.57% { opacity: 1; transform: none; stroke-width: 2px; animation-timing-function: steps(1, end); }
  91.69%, 100% { opacity: 0; transform: none; stroke-width: 2px; }
}
@keyframes la-virus-off-fx-b {
  0% { opacity: 0; transform: none; stroke-width: 2px; animation-timing-function: steps(1, end); }
  19.28% { opacity: 1; transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  48.19%, 56.63% { opacity: 1; transform: translate(5.19px, 0.15px); stroke-width: 2.6px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  91.57% { opacity: 1; transform: none; stroke-width: 2px; animation-timing-function: steps(1, end); }
  91.69%, 100% { opacity: 0; transform: none; stroke-width: 2px; }
}
@keyframes la-virus-off-fx-c {
  0% { opacity: 0; transform: none; stroke-width: 2px; animation-timing-function: steps(1, end); }
  19.28% { opacity: 1; transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  48.19%, 56.63% { opacity: 1; transform: translate(-0.2px, -1.85px); stroke-width: 2.6px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  91.57% { opacity: 1; transform: none; stroke-width: 2px; animation-timing-function: steps(1, end); }
  91.69%, 100% { opacity: 0; transform: none; stroke-width: 2px; }
}
@keyframes la-virus-off-fx-d {
  0% { opacity: 0; transform: none; stroke-width: 2px; animation-timing-function: steps(1, end); }
  19.28% { opacity: 1; transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  48.19%, 56.63% { opacity: 1; transform: translate(3px, 0px); stroke-width: 2.6px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  91.57% { opacity: 1; transform: none; stroke-width: 2px; animation-timing-function: steps(1, end); }
  91.69%, 100% { opacity: 0; transform: none; stroke-width: 2px; }
}
@keyframes la-virus-off-cut {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  18.07% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  18.19% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  57.83% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.5, 0, .8, .7); }
  71.08%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-virus-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  18.07% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  18.19% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  57.83% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.5, 0, .8, .7); }
  71.08%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-virus-off-parts {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  18.07% { opacity: 0; animation-timing-function: steps(1, end); }
  71.33%, 100% { opacity: 1; }
}
@keyframes la-virus-off-fx-whole {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  18.07% { opacity: 1; animation-timing-function: steps(1, end); }
  71.33%, 100% { opacity: 0; }
}
@keyframes la-virus-off-shell {
  0%, 18.07% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .5, .9); }
  65.06% { transform: rotate(90deg); animation-timing-function: steps(1, end); }
  71.45%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-virus-off .la-virus-off__a, .la-virus-off .la-virus-off__b, .la-virus-off .la-virus-off__c, .la-virus-off .la-virus-off__fx-a, .la-virus-off .la-virus-off__fx-b, .la-virus-off .la-virus-off__fx-c, .la-virus-off .la-virus-off__fx-d, .la-virus-off .la-virus-off__cut, .la-virus-off .la-virus-off__slash, .la-virus-off .la-virus-off__parts, .la-virus-off .la-virus-off__fx-whole, .la-virus-off .la-virus-off__shell { animation: none !important; } }
`

export function VirusOffIcon({ size = 24, animate, className, ...props }: VirusOffIconProps) {
  const id = `la-virus-off-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-virus-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-gap`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <rect x="-12" y="-12" width="48" height="48" fill="#fff" stroke="none" />
          <path className="la-virus-off__cut" pathLength={1} stroke="#000" strokeWidth={3.6} strokeLinecap="butt" d="m3.24.76 20 20" />
        </mask>
      </defs>
      <g className="la-virus-off__parts">
        <path d="M12 22v-3" />
        <path d="M12 2v3" />
        <path d="M13 22h-2" />
        <path d="M13 2h-2" />
        <path d="m16.5 19.794-1-1.733" />
        <path d="m16.5 4.205-1 1.732" />
        <path d="M18.891 13.235a7 7 0 0 0-8.126-8.126" />
        <path d="m19.794 7.5-1.732 1" />
        <path d="M2 12h3" />
        <path d="M2 13v-2" />
        <path d="M22 12h-3" />
        <path d="M22 13v-2" />
        <path d="m4.206 16.5 1.732-1" />
        <path d="m4.206 7.5 1.732 1" />
        <path d="M7.05 7.05a7 7 0 0 0 9.9 9.9" />
        <path d="m7.5 19.794 1-1.733" />
      </g>
      <g mask={`url(#${id}-gap)`}>
        <g className="la-virus-off__fx-whole">
          <g className="la-virus-off__shell">
            <path className="la-virus-off__fx-whole-p" d="M12 22v-3" />
            <path className="la-virus-off__fx-whole-p" d="M12 2v3" />
            <path className="la-virus-off__fx-whole-p" d="M13 22h-2" />
            <path className="la-virus-off__fx-whole-p" d="M13 2h-2" />
            <path className="la-virus-off__fx-whole-p" d="m16.5 19.794-1-1.733" />
            <path className="la-virus-off__fx-whole-p" d="m16.5 4.205-1 1.732" />
            <path className="la-virus-off__fx-whole-p" d="m19.794 16.5-1.732-1" />
            <path className="la-virus-off__fx-whole-p" d="m19.794 7.5-1.732 1" />
            <path className="la-virus-off__fx-whole-p" d="M2 12h3" />
            <path className="la-virus-off__fx-whole-p" d="M2 13v-2" />
            <path className="la-virus-off__fx-whole-p" d="M22 12h-3" />
            <path className="la-virus-off__fx-whole-p" d="M22 13v-2" />
            <path className="la-virus-off__fx-whole-p" d="m4.206 16.5 1.732-1" />
            <path className="la-virus-off__fx-whole-p" d="m4.206 7.5 1.732 1" />
            <path className="la-virus-off__fx-whole-p" d="m7.5 19.794 1-1.733" />
            <path className="la-virus-off__fx-whole-p" d="m7.5 4.205 1 1.732" />
            <circle className="la-virus-off__fx-whole-p" cx="12" cy="12" r="7" />
          </g>
        </g>
      </g>
      <path className="la-virus-off__a" d="M12 14.991h.01" />
      <path className="la-virus-off__b" d="M10.01 10h.01" />
      <path className="la-virus-off__c" d="M9 12h.01" />
      <path className="la-virus-off__fx-a" d="M12 14.991h.01" />
      <path className="la-virus-off__fx-b" d="M10.01 10h.01" />
      <path className="la-virus-off__fx-c" d="M9 12h.01" />
      <path className="la-virus-off__fx-d" d="M9 12h.01" />
      <path className="la-virus-off__slash" pathLength={1} d="m2 2 20 20" />
    </svg>
  )
}

export default VirusOffIcon
