import { type SVGProps } from 'react'

export interface VirusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// It multiplies: the shell of the virus turns a quarter round while the three specks inside divide into seven, and
// they join up again as it comes to rest.
const css = `
.la-virus .la-virus__shell { transform-box: view-box; transform-origin: 12px 12px; }
.la-virus .la-virus__fx-a, .la-virus .la-virus__fx-b, .la-virus .la-virus__fx-c, .la-virus .la-virus__fx-d { opacity: 0; }
.la-virus:hover .la-virus__a, .la-virus.la-on .la-virus__a { animation: la-virus-a 0.95s both; }
.la-virus:hover .la-virus__b, .la-virus.la-on .la-virus__b { animation: la-virus-b 0.95s both; }
.la-virus:hover .la-virus__c, .la-virus.la-on .la-virus__c { animation: la-virus-c 0.95s both; }
.la-virus:hover .la-virus__fx-a, .la-virus.la-on .la-virus__fx-a { animation: la-virus-fx-a 0.95s both; }
.la-virus:hover .la-virus__fx-b, .la-virus.la-on .la-virus__fx-b { animation: la-virus-fx-b 0.95s both; }
.la-virus:hover .la-virus__fx-c, .la-virus.la-on .la-virus__fx-c { animation: la-virus-fx-c 0.95s both; }
.la-virus:hover .la-virus__fx-d, .la-virus.la-on .la-virus__fx-d { animation: la-virus-fx-d 0.95s both; }
.la-virus:hover .la-virus__shell, .la-virus.la-on .la-virus__shell { animation: la-virus-shell 0.95s both; }
@keyframes la-virus-a {
  0%, 6.32% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  45.26%, 58.95% { transform: translate(0px, 0.71px); stroke-width: 2.6px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  94.74%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-virus-b {
  0%, 6.32% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  45.26%, 58.95% { transform: translate(1.21px, 0.15px); stroke-width: 2.6px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  94.74%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-virus-c {
  0%, 6.32% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  45.26%, 58.95% { transform: translate(-0.2px, -1.85px); stroke-width: 2.6px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  94.74%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-virus-fx-a {
  0% { opacity: 0; transform: none; stroke-width: 2px; animation-timing-function: steps(1, end); }
  6.32% { opacity: 1; transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  45.26%, 58.95% { opacity: 1; transform: translate(3.2px, -1.14px); stroke-width: 2.6px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  94.74% { opacity: 1; transform: none; stroke-width: 2px; animation-timing-function: steps(1, end); }
  94.84%, 100% { opacity: 0; transform: none; stroke-width: 2px; }
}
@keyframes la-virus-fx-b {
  0% { opacity: 0; transform: none; stroke-width: 2px; animation-timing-function: steps(1, end); }
  6.32% { opacity: 1; transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  45.26%, 58.95% { opacity: 1; transform: translate(-1.99px, -1.7px); stroke-width: 2.6px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  94.74% { opacity: 1; transform: none; stroke-width: 2px; animation-timing-function: steps(1, end); }
  94.84%, 100% { opacity: 0; transform: none; stroke-width: 2px; }
}
@keyframes la-virus-fx-c {
  0% { opacity: 0; transform: none; stroke-width: 2px; animation-timing-function: steps(1, end); }
  6.32% { opacity: 1; transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  45.26%, 58.95% { opacity: 1; transform: translate(-0.2px, 1.85px); stroke-width: 2.6px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  94.74% { opacity: 1; transform: none; stroke-width: 2px; animation-timing-function: steps(1, end); }
  94.84%, 100% { opacity: 0; transform: none; stroke-width: 2px; }
}
@keyframes la-virus-fx-d {
  0% { opacity: 0; transform: none; stroke-width: 2px; animation-timing-function: steps(1, end); }
  6.32% { opacity: 1; transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  45.26%, 58.95% { opacity: 1; transform: translate(3px, 0px); stroke-width: 2.6px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  94.74% { opacity: 1; transform: none; stroke-width: 2px; animation-timing-function: steps(1, end); }
  94.84%, 100% { opacity: 0; transform: none; stroke-width: 2px; }
}
@keyframes la-virus-shell {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  94.74% { transform: rotate(90deg); animation-timing-function: steps(1, end); }
  94.84%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-virus .la-virus__a, .la-virus .la-virus__b, .la-virus .la-virus__c, .la-virus .la-virus__fx-a, .la-virus .la-virus__fx-b, .la-virus .la-virus__fx-c, .la-virus .la-virus__fx-d, .la-virus .la-virus__shell { animation: none !important; } }
`

export function VirusIcon({ size = 24, animate, className, ...props }: VirusIconProps) {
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
      className={`la-virus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-virus__shell">
        <path d="M12 22v-3" />
        <path d="M12 2v3" />
        <path d="M13 22h-2" />
        <path d="M13 2h-2" />
        <path d="m16.5 19.794-1-1.733" />
        <path d="m16.5 4.205-1 1.732" />
        <path d="m19.794 16.5-1.732-1" />
        <path d="m19.794 7.5-1.732 1" />
        <path d="M2 12h3" />
        <path d="M2 13v-2" />
        <path d="M22 12h-3" />
        <path d="M22 13v-2" />
        <path d="m4.206 16.5 1.732-1" />
        <path d="m4.206 7.5 1.732 1" />
        <path d="m7.5 19.794 1-1.733" />
        <path d="m7.5 4.205 1 1.732" />
        <circle cx="12" cy="12" r="7" />
      </g>
      <path className="la-virus__a" d="M12 14.991h.01" />
      <path className="la-virus__b" d="M13.99 10H14" />
      <path className="la-virus__c" d="M9 12h.01" />
      <path className="la-virus__fx-a" d="M12 14.991h.01" />
      <path className="la-virus__fx-b" d="M13.99 10h.01" />
      <path className="la-virus__fx-c" d="M9 12h.01" />
      <path className="la-virus__fx-d" d="M9 12h.01" />
    </svg>
  )
}

export default VirusIcon
