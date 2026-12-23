import { useId, type SVGProps } from 'react'

export interface HdmiPortIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A cable comes up from below, pushes its connector into the port and shoves it up; the port turns solid and a play
// symbol lights up in it: picture on. Then the cable is pulled out again.
const css = `
.la-hdmi-port { overflow: visible; }
.la-hdmi-port .la-hdmi-port__fx-plug, .la-hdmi-port .la-hdmi-port__fx-live { opacity: 0; }
.la-hdmi-port:hover .la-hdmi-port__port, .la-hdmi-port.la-on .la-hdmi-port__port { animation: la-hdmi-port-port 1.2s both; }
.la-hdmi-port:hover .la-hdmi-port__fx-plug, .la-hdmi-port.la-on .la-hdmi-port__fx-plug { animation: la-hdmi-port-plug 1.2s both; }
.la-hdmi-port:hover .la-hdmi-port__fx-live, .la-hdmi-port.la-on .la-hdmi-port__fx-live { animation: la-hdmi-port-live 1.2s both; }
.la-hdmi-port:hover .la-hdmi-port__bar, .la-hdmi-port.la-on .la-hdmi-port__bar { animation: la-hdmi-port-bar 1.2s both; }
@keyframes la-hdmi-port-port {
  0%, 23% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34%, 72% { transform: translateY(-4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88%, 100% { transform: none; }
}
@keyframes la-hdmi-port-plug {
  0% { opacity: 0; transform: translateY(8px); animation-timing-function: steps(1, end); }
  3% { opacity: 1; transform: translateY(8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  23% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34%, 72% { opacity: 1; transform: translateY(-4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  88% { opacity: 1; transform: translateY(8px); animation-timing-function: steps(1, end); }
  89%, 100% { opacity: 0; transform: translateY(8px); }
}
@keyframes la-hdmi-port-live {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  34% { opacity: 1; animation-timing-function: steps(1, end); }
  39% { opacity: 0; animation-timing-function: steps(1, end); }
  44% { opacity: 1; animation-timing-function: steps(1, end); }
  72%, 100% { opacity: 0; }
}
@keyframes la-hdmi-port-bar {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  34% { opacity: 0; animation-timing-function: steps(1, end); }
  39% { opacity: 1; animation-timing-function: steps(1, end); }
  44% { opacity: 0; animation-timing-function: steps(1, end); }
  72%, 100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-hdmi-port .la-hdmi-port__port, .la-hdmi-port .la-hdmi-port__fx-plug, .la-hdmi-port .la-hdmi-port__fx-live, .la-hdmi-port .la-hdmi-port__bar { animation: none !important; } }
`

export function HdmiPortIcon({ size = 24, animate, className, ...props }: HdmiPortIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const playId = `la-hdmi-port-play-${uid}`
  const mouthId = `la-hdmi-port-mouth-${uid}`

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
        <mask id={playId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <path fill="black" stroke="black" strokeWidth={1} d="M10.4 9.5v5l4.3-2.5z" />
        </mask>
        <mask id={mouthId} maskUnits="userSpaceOnUse" stroke="none" x="-6" y="0" width="36" height="44">
          <rect x="-6" y="16" width="36" height="28" fill="white" />
        </mask>
      </defs>
      <g className="la-hdmi-port__port">
        <path d="M22 9a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v4a1 1 0 0 0 1 1h.5a2 2 0 0 1 1.6.8l.3.4A2 2 0 0 0 7 16h10a2 2 0 0 0 1.6-.8l.3-.4a2 2 0 0 1 1.6-.8h.5a1 1 0 0 0 1-1z" />
        <path className="la-hdmi-port__bar" d="M8 12h8" />
        <path className="la-hdmi-port__fx-live" fill="currentColor" mask={`url(#${playId})`} d="M22 9a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v4a1 1 0 0 0 1 1h.5a2 2 0 0 1 1.6.8l.3.4A2 2 0 0 0 7 16h10a2 2 0 0 0 1.6-.8l.3-.4a2 2 0 0 1 1.6-.8h.5a1 1 0 0 0 1-1z" />
      </g>
      {/* the connector: metal tip, grip and cable */}
      <path className="la-hdmi-port__fx-plug" fill="currentColor" stroke="none" d="M9 15.5h6v4H9z" />
      <path className="la-hdmi-port__fx-plug" fill="currentColor" d="M8 19.5h8v2.2a1.5 1.5 0 0 1-1.5 1.5h-5A1.5 1.5 0 0 1 8 21.7z" />
      <path className="la-hdmi-port__fx-plug" d="M12 23v4" />
    </svg>
  )
}

export default HdmiPortIcon
