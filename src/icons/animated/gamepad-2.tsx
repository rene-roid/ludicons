import type { SVGProps } from 'react'

export interface Gamepad2IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// It plays itself: the controls clear the screen and an alien invader marches across it, left, right, left; a cannon
// pops up between the grips, takes one shot and blows it to bits.
const css = `
.la-gamepad-2 .la-gamepad-2__dpad { transform-box: view-box; transform-origin: 8px 11px; }
.la-gamepad-2 .la-gamepad-2__buttons { transform-box: view-box; transform-origin: 16.5px 11px; }
.la-gamepad-2 .la-gamepad-2__fx-invader { opacity: 0; }
.la-gamepad-2 .la-gamepad-2__fx-frame-a { opacity: 0; }
.la-gamepad-2 .la-gamepad-2__fx-frame-b { opacity: 0; }
.la-gamepad-2 .la-gamepad-2__fx-cannon { opacity: 0; transform-box: view-box; transform-origin: 12px 23px; }
.la-gamepad-2 .la-gamepad-2__fx-bolt { opacity: 0; }
.la-gamepad-2 .la-gamepad-2__fx-boom { opacity: 0; transform-box: view-box; transform-origin: 12px 10.2px; }
.la-gamepad-2:hover .la-gamepad-2__dpad, .la-gamepad-2.la-on .la-gamepad-2__dpad { animation: la-gamepad-2-dpad 1.2s both; }
.la-gamepad-2:hover .la-gamepad-2__buttons, .la-gamepad-2.la-on .la-gamepad-2__buttons { animation: la-gamepad-2-buttons 1.2s both; }
.la-gamepad-2:hover .la-gamepad-2__fx-invader, .la-gamepad-2.la-on .la-gamepad-2__fx-invader { animation: la-gamepad-2-march 1.2s both; }
.la-gamepad-2:hover .la-gamepad-2__fx-frame-a, .la-gamepad-2.la-on .la-gamepad-2__fx-frame-a { animation: la-gamepad-2-a 1.2s steps(1, end) both; }
.la-gamepad-2:hover .la-gamepad-2__fx-frame-b, .la-gamepad-2.la-on .la-gamepad-2__fx-frame-b { animation: la-gamepad-2-b 1.2s steps(1, end) both; }
.la-gamepad-2:hover .la-gamepad-2__fx-cannon, .la-gamepad-2.la-on .la-gamepad-2__fx-cannon { animation: la-gamepad-2-cannon 1.2s both; }
.la-gamepad-2:hover .la-gamepad-2__fx-bolt, .la-gamepad-2.la-on .la-gamepad-2__fx-bolt { animation: la-gamepad-2-bolt 1.2s both; }
.la-gamepad-2:hover .la-gamepad-2__fx-boom, .la-gamepad-2.la-on .la-gamepad-2__fx-boom { animation: la-gamepad-2-boom 1.2s both; }
@keyframes la-gamepad-2-dpad {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  3.33% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  8.33% { opacity: 1; transform: scale(.5); animation-timing-function: steps(1, end); }
  8.42% { opacity: 0; transform: scale(.5); animation-timing-function: steps(1, end); }
  80% { opacity: 1; transform: scale(.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  89.17% { opacity: 1; transform: none; animation-timing-function: linear; }
  100% { opacity: 1; transform: none; }
}
@keyframes la-gamepad-2-buttons {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  3.33% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  8.33% { opacity: 1; transform: scale(.5); animation-timing-function: steps(1, end); }
  8.42% { opacity: 0; transform: scale(.5); animation-timing-function: steps(1, end); }
  85% { opacity: 1; transform: scale(.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  94.17% { opacity: 1; transform: none; animation-timing-function: linear; }
  100% { opacity: 1; transform: none; }
}
@keyframes la-gamepad-2-march {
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
@keyframes la-gamepad-2-a {
  0% { opacity: 0; }
  9.17% { opacity: 1; }
  19.17% { opacity: 0; }
  29.17% { opacity: 1; }
  39.17% { opacity: 0; }
  49.17% { opacity: 1; }
  59.17% { opacity: 0; }
  100% { opacity: 1; }
}
@keyframes la-gamepad-2-b {
  0% { opacity: 0; }
  9.17% { opacity: 0; }
  19.17% { opacity: 1; }
  29.17% { opacity: 0; }
  39.17% { opacity: 1; }
  49.17% { opacity: 0; }
  59.17% { opacity: 1; }
  100% { opacity: 0; }
}
@keyframes la-gamepad-2-cannon {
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
@keyframes la-gamepad-2-bolt {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  53.33% { opacity: 1; transform: none; animation-timing-function: linear; }
  61.67% { opacity: 1; transform: translateY(-5.5px); animation-timing-function: steps(1, end); }
  61.75% { opacity: 0; transform: translateY(-5.5px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-gamepad-2-boom {
  0% { opacity: 0; transform: scale(.45); animation-timing-function: steps(1, end); }
  61.67% { opacity: 1; transform: scale(.45); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  73.33% { opacity: 1; transform: none; animation-timing-function: linear; }
  78.33% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  78.42% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: scale(.45); }
}
@media (prefers-reduced-motion: reduce) { .la-gamepad-2 .la-gamepad-2__dpad, .la-gamepad-2 .la-gamepad-2__buttons, .la-gamepad-2 .la-gamepad-2__fx-invader, .la-gamepad-2 .la-gamepad-2__fx-frame-a, .la-gamepad-2 .la-gamepad-2__fx-frame-b, .la-gamepad-2 .la-gamepad-2__fx-cannon, .la-gamepad-2 .la-gamepad-2__fx-bolt, .la-gamepad-2 .la-gamepad-2__fx-boom { animation: none !important; } }
`

export function Gamepad2Icon({ size = 24, animate, className, ...props }: Gamepad2IconProps) {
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
      className={`la-gamepad-2${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-gamepad-2__dpad">
        <line x1="6" x2="10" y1="11" y2="11" />
        <line x1="8" x2="8" y1="9" y2="13" />
      </g>
      <g className="la-gamepad-2__buttons">
        <line x1="15" x2="15.01" y1="12" y2="12" />
        <line x1="18" x2="18.01" y1="10" y2="10" />
      </g>
      <path d="M17.32 5H6.68a4 4 0 0 0-3.978 3.59l-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258q-.01-.075-.017-.151A4 4 0 0 0 17.32 5" />
      <g className="la-gamepad-2__fx-invader">
        <path className="la-gamepad-2__fx-frame-a" fill="currentColor" stroke="none" d="M9.3 6.9h1.08v1.08h-1.08zM13.62 6.9h1.08v1.08h-1.08zM8.22 7.92h7.56v1.14h-7.56zM7.14 9h2.16v1.14h-2.16zM10.38 9h3.24v1.14h-3.24zM14.7 9h2.16v1.14h-2.16zM7.14 10.08h9.72v1.14h-9.72zM7.14 11.16h1.08v1.14h-1.08zM9.3 11.16h1.08v1.14h-1.08zM13.62 11.16h1.08v1.14h-1.08zM15.78 11.16h1.08v1.14h-1.08zM10.38 12.24h1.08v1.14h-1.08zM12.54 12.24h1.08v1.14h-1.08z" />
        <path className="la-gamepad-2__fx-frame-b" fill="currentColor" stroke="none" d="M7.14 6.9h1.08v1.08h-1.08zM9.3 6.9h1.08v1.08h-1.08zM13.62 6.9h1.08v1.08h-1.08zM15.78 6.9h1.08v1.08h-1.08zM7.14 7.92h1.08v1.14h-1.08zM9.3 7.92h5.4v1.14h-5.4zM15.78 7.92h1.08v1.14h-1.08zM7.14 9h2.16v1.14h-2.16zM10.38 9h3.24v1.14h-3.24zM14.7 9h2.16v1.14h-2.16zM8.22 10.08h7.56v1.14h-7.56zM9.3 11.16h1.08v1.14h-1.08zM13.62 11.16h1.08v1.14h-1.08zM8.22 12.24h1.08v1.14h-1.08zM14.7 12.24h1.08v1.14h-1.08z" />
      </g>
      <path className="la-gamepad-2__fx-bolt" d="M12 19.2v-1.4" />
      <path className="la-gamepad-2__fx-cannon" fill="currentColor" stroke="none" d="M9.2 23.2v-1.6a.6.6 0 0 1 .6-.6h1.2v-1.6h2V21h1.2a.6.6 0 0 1 .6.6v1.6z" />
      <path className="la-gamepad-2__fx-boom" fill="currentColor" stroke="none" d="M5.85 7.45h1.5v1.5h-1.5zM8.75 6.65h1.3v1.3h-1.3zM11.7 6.9h1.8v1.8h-1.8zM14.9 6.7h1.4v1.4h-1.4zM16.55 9.05h1.5v1.5h-1.5zM14.05 9.95h1.9v1.9h-1.9zM16.25 12.15h1.3v1.3h-1.3zM12.05 12.25h1.5v1.5h-1.5zM9.05 11.05h1.9v1.9h-1.9zM6.4 12.2h1.4v1.4h-1.4zM7.7 9.1h1.6v1.6h-1.6zM10.8 9.5h1.2v1.2h-1.2z" />
    </svg>
  )
}

export default Gamepad2Icon
