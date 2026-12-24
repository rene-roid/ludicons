import type { SVGProps } from 'react'

export interface Gamepad2PlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// It plays itself: the controls clear the screen and an alien invader marches across it, left, right, left; a cannon
// pops up between the grips, takes one shot and blows it to bits.
const css = `
.la-gamepad-2-playful .la-gamepad-2-playful__dpad { transform-box: view-box; transform-origin: 8px 11px; }
.la-gamepad-2-playful .la-gamepad-2-playful__buttons { transform-box: view-box; transform-origin: 16.5px 11px; }
.la-gamepad-2-playful .la-gamepad-2-playful__fx-invader { opacity: 0; }
.la-gamepad-2-playful .la-gamepad-2-playful__fx-frame-a { opacity: 0; }
.la-gamepad-2-playful .la-gamepad-2-playful__fx-frame-b { opacity: 0; }
.la-gamepad-2-playful .la-gamepad-2-playful__fx-cannon { opacity: 0; transform-box: view-box; transform-origin: 12px 23px; }
.la-gamepad-2-playful .la-gamepad-2-playful__fx-bolt { opacity: 0; }
.la-gamepad-2-playful .la-gamepad-2-playful__fx-boom { opacity: 0; transform-box: view-box; transform-origin: 12px 10.2px; }
.la-gamepad-2-playful:hover .la-gamepad-2-playful__dpad, .la-gamepad-2-playful.la-on .la-gamepad-2-playful__dpad { animation: la-gamepad-2-playful-dpad 1.2s both; }
.la-gamepad-2-playful:hover .la-gamepad-2-playful__buttons, .la-gamepad-2-playful.la-on .la-gamepad-2-playful__buttons { animation: la-gamepad-2-playful-buttons 1.2s both; }
.la-gamepad-2-playful:hover .la-gamepad-2-playful__fx-invader, .la-gamepad-2-playful.la-on .la-gamepad-2-playful__fx-invader { animation: la-gamepad-2-playful-march 1.2s both; }
.la-gamepad-2-playful:hover .la-gamepad-2-playful__fx-frame-a, .la-gamepad-2-playful.la-on .la-gamepad-2-playful__fx-frame-a { animation: la-gamepad-2-playful-a 1.2s steps(1, end) both; }
.la-gamepad-2-playful:hover .la-gamepad-2-playful__fx-frame-b, .la-gamepad-2-playful.la-on .la-gamepad-2-playful__fx-frame-b { animation: la-gamepad-2-playful-b 1.2s steps(1, end) both; }
.la-gamepad-2-playful:hover .la-gamepad-2-playful__fx-cannon, .la-gamepad-2-playful.la-on .la-gamepad-2-playful__fx-cannon { animation: la-gamepad-2-playful-cannon 1.2s both; }
.la-gamepad-2-playful:hover .la-gamepad-2-playful__fx-bolt, .la-gamepad-2-playful.la-on .la-gamepad-2-playful__fx-bolt { animation: la-gamepad-2-playful-bolt 1.2s both; }
.la-gamepad-2-playful:hover .la-gamepad-2-playful__fx-boom, .la-gamepad-2-playful.la-on .la-gamepad-2-playful__fx-boom { animation: la-gamepad-2-playful-boom 1.2s both; }
@keyframes la-gamepad-2-playful-dpad {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  3.33% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  8.33% { opacity: 1; transform: scale(.5); animation-timing-function: steps(1, end); }
  8.42% { opacity: 0; transform: scale(.5); animation-timing-function: steps(1, end); }
  80% { opacity: 1; transform: scale(.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  89.17% { opacity: 1; transform: none; animation-timing-function: linear; }
  100% { opacity: 1; transform: none; }
}
@keyframes la-gamepad-2-playful-buttons {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  3.33% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  8.33% { opacity: 1; transform: scale(.5); animation-timing-function: steps(1, end); }
  8.42% { opacity: 0; transform: scale(.5); animation-timing-function: steps(1, end); }
  85% { opacity: 1; transform: scale(.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  94.17% { opacity: 1; transform: none; animation-timing-function: linear; }
  100% { opacity: 1; transform: none; }
}
@keyframes la-gamepad-2-playful-march {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  9.17% { opacity: 1; transform: translateX(-1.6px); animation-timing-function: steps(1, end); }
  19.17% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  29.17% { opacity: 1; transform: translateX(1.6px); animation-timing-function: steps(1, end); }
  39.17% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  49.17% { opacity: 1; transform: translateX(-1.6px); animation-timing-function: steps(1, end); }
  59.17% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  61.67% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-gamepad-2-playful-a {
  0% { opacity: 0; }
  9.17% { opacity: 1; }
  19.17% { opacity: 0; }
  29.17% { opacity: 1; }
  39.17% { opacity: 0; }
  49.17% { opacity: 1; }
  59.17% { opacity: 0; }
  100% { opacity: 1; }
}
@keyframes la-gamepad-2-playful-b {
  0% { opacity: 0; }
  9.17% { opacity: 0; }
  19.17% { opacity: 1; }
  29.17% { opacity: 0; }
  39.17% { opacity: 1; }
  49.17% { opacity: 0; }
  59.17% { opacity: 1; }
  100% { opacity: 0; }
}
@keyframes la-gamepad-2-playful-cannon {
  0% { opacity: 0; transform: scale(.3); animation-timing-function: steps(1, end); }
  24.17% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  33.33% { opacity: 1; transform: none; animation-timing-function: linear; }
  53.33% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  55.83% { opacity: 1; transform: translateY(.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  63.33% { opacity: 1; transform: none; animation-timing-function: linear; }
  75% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  81.67% { opacity: 1; transform: scale(.3); animation-timing-function: steps(1, end); }
  81.75% { opacity: 0; transform: scale(.3); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: scale(.3); }
}
@keyframes la-gamepad-2-playful-bolt {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  53.33% { opacity: 1; transform: none; animation-timing-function: linear; }
  61.67% { opacity: 1; transform: translateY(-5.5px); animation-timing-function: steps(1, end); }
  61.75% { opacity: 0; transform: translateY(-5.5px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-gamepad-2-playful-boom {
  0% { opacity: 0; stroke-width: 1.5; transform: scale(.45); animation-timing-function: steps(1, end); }
  61.67% { opacity: 1; stroke-width: 1.5; transform: scale(.45); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  71% { opacity: 1; stroke-width: 1.5; transform: none; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  85% { opacity: 1; stroke-width: 0; transform: scale(1.12); }
  100% { opacity: 0; stroke-width: 0; transform: scale(1.12); }
}
@media (prefers-reduced-motion: reduce) { .la-gamepad-2-playful .la-gamepad-2-playful__dpad, .la-gamepad-2-playful .la-gamepad-2-playful__buttons, .la-gamepad-2-playful .la-gamepad-2-playful__fx-invader, .la-gamepad-2-playful .la-gamepad-2-playful__fx-frame-a, .la-gamepad-2-playful .la-gamepad-2-playful__fx-frame-b, .la-gamepad-2-playful .la-gamepad-2-playful__fx-cannon, .la-gamepad-2-playful .la-gamepad-2-playful__fx-bolt, .la-gamepad-2-playful .la-gamepad-2-playful__fx-boom { animation: none !important; } }
`

export function Gamepad2PlayfulIcon({ size = 24, animate, className, ...props }: Gamepad2PlayfulIconProps) {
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
      className={`la-gamepad-2-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-gamepad-2-playful__dpad">
        <line x1="6" x2="10" y1="11" y2="11" />
        <line x1="8" x2="8" y1="9" y2="13" />
      </g>
      <g className="la-gamepad-2-playful__buttons">
        <line x1="15" x2="15.01" y1="12" y2="12" />
        <line x1="18" x2="18.01" y1="10" y2="10" />
      </g>
      <path d="M17.32 5H6.68a4 4 0 0 0-3.978 3.59l-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258q-.01-.075-.017-.151A4 4 0 0 0 17.32 5" />
      <g className="la-gamepad-2-playful__fx-invader">
        <path className="la-gamepad-2-playful__fx-frame-a" fill="currentColor" stroke="none" d="M9.3 6.9h1.08v1.08h-1.08zM13.62 6.9h1.08v1.08h-1.08zM8.22 7.92h7.56v1.14h-7.56zM7.14 9h2.16v1.14h-2.16zM10.38 9h3.24v1.14h-3.24zM14.7 9h2.16v1.14h-2.16zM7.14 10.08h9.72v1.14h-9.72zM7.14 11.16h1.08v1.14h-1.08zM9.3 11.16h1.08v1.14h-1.08zM13.62 11.16h1.08v1.14h-1.08zM15.78 11.16h1.08v1.14h-1.08zM10.38 12.24h1.08v1.14h-1.08zM12.54 12.24h1.08v1.14h-1.08z" />
        <path className="la-gamepad-2-playful__fx-frame-b" fill="currentColor" stroke="none" d="M7.14 6.9h1.08v1.08h-1.08zM9.3 6.9h1.08v1.08h-1.08zM13.62 6.9h1.08v1.08h-1.08zM15.78 6.9h1.08v1.08h-1.08zM7.14 7.92h1.08v1.14h-1.08zM9.3 7.92h5.4v1.14h-5.4zM15.78 7.92h1.08v1.14h-1.08zM7.14 9h2.16v1.14h-2.16zM10.38 9h3.24v1.14h-3.24zM14.7 9h2.16v1.14h-2.16zM8.22 10.08h7.56v1.14h-7.56zM9.3 11.16h1.08v1.14h-1.08zM13.62 11.16h1.08v1.14h-1.08zM8.22 12.24h1.08v1.14h-1.08zM14.7 12.24h1.08v1.14h-1.08z" />
      </g>
      <path className="la-gamepad-2-playful__fx-bolt" d="M12 19.2v-1.4" />
      <path className="la-gamepad-2-playful__fx-cannon" fill="currentColor" stroke="none" d="M9.2 23.2v-1.6a.6.6 0 0 1 .6-.6h1.2v-1.6h2V21h1.2a.6.6 0 0 1 .6.6v1.6z" />
      <path className="la-gamepad-2-playful__fx-boom" strokeLinecap="square" strokeWidth={1.5} d="M6.6 8.2h.01M9.4 7.3h.01M12.6 7.8h.01M15.6 7.4h.01M17.3 9.8h.01M15 10.9h.01M16.9 12.8h.01M12.8 13h.01M10 12h.01M7.1 12.9h.01M8.5 9.9h.01M11.4 10.1h.01" />
    </svg>
  )
}

export default Gamepad2PlayfulIcon
