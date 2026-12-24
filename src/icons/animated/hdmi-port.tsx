import { type SVGProps, useId } from 'react'

export interface HdmiPortIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Plugged in: a cable comes up from below and its connector goes into the port, which fills up with signal, solid
// with the contact bar in white; the signal drains and the cable is drawn out again.
const css = `
.la-hdmi-port { overflow: visible; }
.la-hdmi-port .la-hdmi-port__fx-plug { transform-box: view-box; transform-origin: 12px 20px; }
.la-hdmi-port .la-hdmi-port__fx-plug { opacity: 0; }
.la-hdmi-port .la-hdmi-port__fx-live { opacity: 0; }
.la-hdmi-port:hover .la-hdmi-port__port, .la-hdmi-port.la-on .la-hdmi-port__port { animation: la-hdmi-port-port 1.08s both; }
.la-hdmi-port:hover .la-hdmi-port__fx-plug, .la-hdmi-port.la-on .la-hdmi-port__fx-plug { animation: la-hdmi-port-plug 1.08s both; }
.la-hdmi-port:hover .la-hdmi-port__fx-live, .la-hdmi-port.la-on .la-hdmi-port__fx-live { animation: la-hdmi-port-live 1.08s both; }
@keyframes la-hdmi-port-port {
  0%, 24.07% { transform: none; animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  34.26%, 68.52% { transform: translateY(-4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90.74%, 100% { transform: none; }
}
@keyframes la-hdmi-port-plug {
  0% { transform: translateY(9px) scale(0); opacity: 1; animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  12.04% { transform: translateY(6px); opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  24.07% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  34.26%, 68.52% { transform: translateY(-4px); opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  85.19% { transform: translateY(6px); opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.22%, 100% { transform: translateY(8px) scale(0); opacity: 1; }
}
@keyframes la-hdmi-port-live {
  0%, 32.41% { transform: translateY(10px); opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  50%, 61.11% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  81.48%, 100% { transform: translateY(10px); opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-hdmi-port .la-hdmi-port__port, .la-hdmi-port .la-hdmi-port__fx-plug, .la-hdmi-port .la-hdmi-port__fx-live { animation: none !important; } }
`

export function HdmiPortIcon({ size = 24, animate, className, ...props }: HdmiPortIconProps) {
  const id = `la-hdmi-port-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-hdmi-port${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-port`}><path d="M22 9a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v4a1 1 0 0 0 1 1h.5a2 2 0 0 1 1.6.8l.3.4A2 2 0 0 0 7 16h10a2 2 0 0 0 1.6-.8l.3-.4a2 2 0 0 1 1.6-.8h.5a1 1 0 0 0 1-1z" /></clipPath>
        <mask id={`${id}-bar`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path stroke="#000" d="M8 12h8" />
        </mask>
        <mask id={`${id}-signal`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <rect className="la-hdmi-port__fx-live" x="1" y="7" width="22" height="10" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-hdmi-port__port">
        <path d="M22 9a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v4a1 1 0 0 0 1 1h.5a2 2 0 0 1 1.6.8l.3.4A2 2 0 0 0 7 16h10a2 2 0 0 0 1.6-.8l.3-.4a2 2 0 0 1 1.6-.8h.5a1 1 0 0 0 1-1z" />
        <g mask={`url(#${id}-signal)`}>
          <path d="M8 12h8" />
        </g>
        <g mask={`url(#${id}-bar)`}>
          <g clipPath={`url(#${id}-port)`}>
            <rect className="la-hdmi-port__fx-live" x="1" y="7" width="22" height="10" fill="currentColor" stroke="none" />
          </g>
        </g>
      </g>
      <path className="la-hdmi-port__fx-plug" fill="currentColor" stroke="none" d="M9 15.5h6v4H9z" />
      <path className="la-hdmi-port__fx-plug" fill="currentColor" d="M8 19.5h8v2.2a1.5 1.5 0 0 1-1.5 1.5h-5A1.5 1.5 0 0 1 8 21.7z" />
      <path className="la-hdmi-port__fx-plug" d="M12 23v3" />
    </svg>
  )
}

export default HdmiPortIcon
