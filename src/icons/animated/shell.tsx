import { useId, type SVGProps } from 'react'

export interface ShellIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Somebody lives here: the shell is hoisted onto the back of a hermit crab, who pops out from under it with his eyes on
// stalks, scuttles along snapping his claw, then ducks back in and leaves just a shell on the beach.
const css = `
.la-shell .la-shell__home { transform-box: view-box; transform-origin: 12px 11px; }
.la-shell .la-shell__fx-crab { opacity: 0; transform-box: view-box; transform-origin: 15px 16px; }
.la-shell .la-shell__fx-leg-a, .la-shell .la-shell__fx-leg-b, .la-shell .la-shell__fx-claw, .la-shell .la-shell__fx-bite { opacity: 0; transform-box: view-box; }
.la-shell .la-shell__fx-claw { transform-origin: 16px 16.6px; }
.la-shell:hover .la-shell__home, .la-shell.la-on .la-shell__home { animation: la-shell-home 1.3s both; }
.la-shell:hover .la-shell__fx-crab, .la-shell.la-on .la-shell__fx-crab { animation: la-shell-crab 1.3s both; }
.la-shell:hover .la-shell__fx-leg-a, .la-shell.la-on .la-shell__fx-leg-a { opacity: 1; animation: la-shell-step-a 1.3s both; }
.la-shell:hover .la-shell__fx-leg-b, .la-shell.la-on .la-shell__fx-leg-b { opacity: 1; animation: la-shell-step-b 1.3s both; }
.la-shell:hover .la-shell__fx-claw, .la-shell.la-on .la-shell__fx-claw { opacity: 1; animation: la-shell-claw 1.3s both; }
.la-shell:hover .la-shell__fx-bite, .la-shell.la-on .la-shell__fx-bite { opacity: 1; animation: la-shell-snap 1.3s steps(1, end) both; }
@keyframes la-shell-home {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  13.08% { transform: translate(-3.4px, -2.3px) scale(.7); animation-timing-function: ease-out; }
  23.08% { transform: translate(-3.4px, -2.3px) scale(.7); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  27.69% { transform: translate(-3.4px, -3.2px) scale(.7); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  32.31% { transform: translate(-3.4px, -2.3px) scale(.7); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  36.92% { transform: translate(-3.4px, -3.2px) scale(.7); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  41.54% { transform: translate(-3.4px, -2.3px) scale(.7); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  46.15% { transform: translate(-3.4px, -3.2px) scale(.7); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  50.77% { transform: translate(-3.4px, -2.3px) scale(.7); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  55.38% { transform: translate(-3.4px, -3.2px) scale(.7); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  60% { transform: translate(-3.4px, -2.3px) scale(.7); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  64.62% { transform: translate(-3.4px, -3.2px) scale(.7); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  69.23% { transform: translate(-3.4px, -2.3px) scale(.7); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  73.85% { transform: translate(-3.4px, -3.2px) scale(.7); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  78.46% { transform: translate(-3.4px, -2.3px) scale(.7); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  84.62% { transform: translate(-3.4px, -2.3px) scale(.7); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  97.69% { transform: none; }
  100% { transform: none; }
}
@keyframes la-shell-crab {
  0% { opacity: 0; transform: translate(-3px, -4px) scale(.35); animation-timing-function: steps(1, end); }
  11.54% { opacity: 1; transform: translate(-3px, -4px) scale(.35); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  22.31% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  27.69% { opacity: 1; transform: translateY(-.9px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  32.31% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  36.92% { opacity: 1; transform: translateY(-.9px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  41.54% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  46.15% { opacity: 1; transform: translateY(-.9px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  50.77% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  55.38% { opacity: 1; transform: translateY(-.9px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  60% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  64.62% { opacity: 1; transform: translateY(-.9px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  69.23% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  73.85% { opacity: 1; transform: translateY(-.9px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  78.46% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  79.23% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  85.38% { opacity: 1; transform: translate(-3px, -4px) scale(.35); animation-timing-function: steps(1, end); }
  85.46% { opacity: 0; transform: translate(-3px, -4px) scale(.35); }
  100% { opacity: 0; transform: translate(-3px, -4px) scale(.35); }
}
@keyframes la-shell-step-a {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  23.08% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  32.31% { transform: rotate(17deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  41.54% { transform: rotate(-17deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  50.77% { transform: rotate(17deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  60% { transform: rotate(-17deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  69.23% { transform: rotate(17deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  78.46% { transform: none; }
  100% { transform: none; }
}
@keyframes la-shell-step-b {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  23.08% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  32.31% { transform: rotate(-17deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  41.54% { transform: rotate(17deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  50.77% { transform: rotate(-17deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  60% { transform: rotate(17deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  69.23% { transform: rotate(-17deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  78.46% { transform: none; }
  100% { transform: none; }
}
@keyframes la-shell-claw {
  0% { transform: none; }
  25.38% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  34.62% { transform: rotate(-22deg); animation-timing-function: steps(1, end); }
  71.54% { transform: rotate(-22deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  78.46% { transform: none; }
  100% { transform: none; }
}
@keyframes la-shell-snap {
  0% { opacity: 1; }
  41.54% { opacity: 0; }
  47.69% { opacity: 1; }
  55.38% { opacity: 0; }
  61.54% { opacity: 1; }
  100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-shell .la-shell__home, .la-shell .la-shell__fx-crab, .la-shell .la-shell__fx-leg-a, .la-shell .la-shell__fx-leg-b, .la-shell .la-shell__fx-claw, .la-shell .la-shell__fx-bite { animation: none !important; } }
`

export function ShellIcon({ size = 24, animate, className, ...props }: ShellIconProps) {
  const maskId = `la-shell-crab-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-shell${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={maskId} maskUnits="userSpaceOnUse" x="-2" y="-2" width="28" height="28">
          <rect x="-2" y="-2" width="28" height="28" fill="white" stroke="none" />
          <g className="la-shell__fx-crab" stroke="black" fill="black">
            <path strokeWidth={6} d="M12.4 16.6h3.4" />
            <path strokeWidth={4.2} d="m16 15.4.4-4.4" />
          </g>
        </mask>
      </defs>
      <g className="la-shell__fx-crab">
        <path className="la-shell__fx-leg-a" style={{ transformOrigin: '6.8px 16.6px' }} strokeWidth={1.8} d="M6.8 16.6 4.2 18.6l-.6 3.3" />
        <path className="la-shell__fx-leg-b" style={{ transformOrigin: '9.8px 17px' }} strokeWidth={1.8} d="m9.8 17-1.3 2-.1 2.9" />
        <path className="la-shell__fx-leg-a" style={{ transformOrigin: '13.6px 17px' }} strokeWidth={1.8} d="m13.6 17 .3 4.9" />
        <path className="la-shell__fx-crab-part" strokeWidth={4} d="M12.4 16.6h3.4" />
        <path className="la-shell__fx-crab-part" strokeWidth={1.4} d="m15.8 15.6.5-4M17 15.6l2.4-3.2" />
        <circle className="la-shell__fx-crab-part" cx="16.4" cy="10.8" r="1.5" fill="currentColor" stroke="none" />
        <circle className="la-shell__fx-crab-part" cx="19.8" cy="11.6" r="1.5" fill="currentColor" stroke="none" />
        <g className="la-shell__fx-claw">
          <path className="la-shell__fx-crab-part" strokeWidth={1.8} d="m16 17.4 2.6 1.4" />
          <path className="la-shell__fx-crab-part" fill="currentColor" stroke="none" d="M20 18.9 20.5 15.9A3 3 0 1 0 22.9 18.4z" />
          <path className="la-shell__fx-bite" fill="currentColor" stroke="none" d="M20 18.9 19.5 15.95A3 3 0 0 1 21.4 16.25zM20 18.9 22.6 17.4A3 3 0 0 1 22.98 19.2z" />
        </g>
      </g>
      <g mask={`url(#${maskId})`}>
        <path className="la-shell__home" d="M14 11a2 2 0 1 1-4 0 4 4 0 0 1 8 0 6 6 0 0 1-12 0 8 8 0 0 1 16 0 10 10 0 1 1-20 0 11.93 11.93 0 0 1 2.42-7.22 2 2 0 1 1 3.16 2.44" />
      </g>
    </svg>
  )
}

export default ShellIcon
