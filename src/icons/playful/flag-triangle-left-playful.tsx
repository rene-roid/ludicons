import { type SVGProps, useId } from 'react'

export interface FlagTriangleLeftPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The perfect putt: the green spreads out around the pin, the ball comes rolling up slower and slower, stops on the
// lip of the hole, thinks about it, and drops in, and the pennant flaps for joy. Shared by the flags: the wind gets
// up and real waves run out along the cloth from the pole (a stand-in whose path ripples; the pole stands still).
const css = `
.la-flag-triangle-left-playful { overflow: visible; }
.la-flag-triangle-left-playful .la-flag-triangle-left-playful__fx-cloth { opacity: 0; }
.la-flag-triangle-left-playful .la-flag-triangle-left-playful__fx-ball { opacity: 0; }
.la-flag-triangle-left-playful .la-flag-triangle-left-playful__fx-far { opacity: 0; transform-box: view-box; transform-origin: 11px 22px; }
.la-flag-triangle-left-playful .la-flag-triangle-left-playful__fx-near { opacity: 0; transform-box: view-box; transform-origin: 21px 22px; }
.la-flag-triangle-left-playful:hover .la-flag-triangle-left-playful__cloth, .la-flag-triangle-left-playful.la-on .la-flag-triangle-left-playful__cloth { animation: la-flag-triangle-left-playful-swap 1.35s steps(1, end) both; }
.la-flag-triangle-left-playful:hover .la-flag-triangle-left-playful__fx-cloth, .la-flag-triangle-left-playful.la-on .la-flag-triangle-left-playful__fx-cloth { animation: la-flag-triangle-left-playful-wave 1.35s both; }
.la-flag-triangle-left-playful:hover .la-flag-triangle-left-playful__fx-ball, .la-flag-triangle-left-playful.la-on .la-flag-triangle-left-playful__fx-ball { animation: la-flag-triangle-left-playful-ball 1.35s both; }
.la-flag-triangle-left-playful:hover .la-flag-triangle-left-playful__fx-far, .la-flag-triangle-left-playful.la-on .la-flag-triangle-left-playful__fx-far { animation: la-flag-triangle-left-playful-grow 1.35s both; }
.la-flag-triangle-left-playful:hover .la-flag-triangle-left-playful__fx-near, .la-flag-triangle-left-playful.la-on .la-flag-triangle-left-playful__fx-near { animation: la-flag-triangle-left-playful-grow 1.35s both; }
@keyframes la-flag-triangle-left-playful-swap {
  0% { opacity: 1; }
  1.48% { opacity: 0; }
  95.63% { opacity: 1; }
}
@keyframes la-flag-triangle-left-playful-wave {
  0% { opacity: 0; d: path("M18 22C18 15.6 18 9.2 18 2.8C18 2.52 17.85 2.26 17.62 2.12C17.38 1.97 17.08 1.96 16.83 2.09C15.57 2.72 14.3 3.35 13.04 3.99C11.77 4.62 10.51 5.25 9.24 5.88C7.98 6.52 6.71 7.15 5.45 7.78C5.17 7.91 5 8.19 5 8.5C5 8.81 5.17 9.09 5.45 9.22C6.84 9.92 8.24 10.62 9.63 11.31C11.03 12.01 12.42 12.71 13.82 13.41C15.21 14.1 16.61 14.8 18 15.5"); animation-timing-function: steps(1, end); }
  1.48% { opacity: 1; d: path("M18 22C18 15.6 18 9.2 18 2.8C18 2.52 17.85 2.26 17.62 2.12C17.38 1.97 17.08 1.96 16.83 2.09C15.57 2.72 14.3 3.35 13.04 3.99C11.77 4.62 10.51 5.25 9.24 5.88C7.98 6.52 6.71 7.15 5.45 7.78C5.17 7.91 5 8.19 5 8.5C5 8.81 5.17 9.09 5.45 9.22C6.84 9.92 8.24 10.62 9.63 11.31C11.03 12.01 12.42 12.71 13.82 13.41C15.21 14.1 16.61 14.8 18 15.5"); animation-timing-function: linear; }
  5.56% { opacity: 1; d: path("M18 22C18 15.6 18 9.2 18 2.8C18 2.52 17.85 2.26 17.62 2.11C17.38 1.96 17.08 1.95 16.83 2.08C15.57 2.72 14.3 3.4 13.04 4.1C11.77 4.8 10.51 5.44 9.24 6C7.98 6.51 6.71 7.01 5.45 7.54C5.17 7.66 5 7.93 5 8.24C5 8.54 5.17 8.83 5.45 8.98C6.84 9.8 8.24 10.64 9.63 11.46C11.03 12.2 12.42 12.86 13.82 13.48C15.21 14.11 16.61 14.79 18 15.5"); animation-timing-function: linear; }
  9.63% { opacity: 1; d: path("M18 22C18 15.6 18 9.2 18 2.8C18 2.52 17.85 2.26 17.62 2.1C17.38 1.95 17.08 1.92 16.83 2.03C15.57 2.58 14.3 3.21 13.04 3.98C11.77 4.89 10.51 5.82 9.24 6.62C7.98 7.18 6.71 7.54 5.45 7.76C5.17 7.8 5 8.01 5 8.32C5 8.63 5.17 8.97 5.45 9.2C6.84 10.35 8.24 11.31 9.63 12.02C11.03 12.47 12.42 12.83 13.82 13.29C15.21 13.95 16.61 14.73 18 15.5"); animation-timing-function: linear; }
  13.7% { opacity: 1; d: path("M18 22C18 15.6 18 9.2 18 2.8C18 2.52 17.85 2.26 17.62 2.11C17.38 1.96 17.08 1.94 16.83 2.05C15.57 2.51 14.3 2.9 13.04 3.4C11.77 4.17 10.51 5.25 9.24 6.47C7.98 7.59 6.71 8.44 5.45 8.94C5.17 9 5 9.22 5 9.52C5 9.83 5.17 10.17 5.45 10.38C6.84 11.21 8.24 11.61 9.63 11.72C11.03 11.79 12.42 12.15 13.82 12.88C15.21 13.82 16.61 14.74 18 15.5"); animation-timing-function: linear; }
  17.78% { opacity: 1; d: path("M18 22C18 15.6 18 9.2 18 2.8C18 2.52 17.85 2.27 17.62 2.13C17.38 2 17.08 2 16.83 2.14C15.57 2.73 14.3 3.12 13.04 3.36C11.77 3.66 10.51 4.25 9.24 5.25C7.98 6.53 6.71 7.87 5.45 9.07C5.17 9.29 5 9.62 5 9.93C5 10.23 5.17 10.47 5.45 10.51C6.84 10.57 8.24 10.48 9.63 10.52C11.03 10.98 12.42 11.89 13.82 13.03C15.21 14.06 16.61 14.86 18 15.5"); animation-timing-function: linear; }
  21.85% { opacity: 1; d: path("M18 22C18 15.6 18 9.2 18 2.8C18 2.52 17.85 2.27 17.62 2.14C17.38 2.01 17.08 2.03 16.83 2.19C15.57 2.96 14.3 3.61 13.04 4C11.77 4.15 10.51 4.26 9.24 4.61C7.98 5.36 6.71 6.46 5.45 7.81C5.17 8.12 5 8.51 5 8.81C5 9.12 5.17 9.29 5.45 9.25C6.84 9.17 8.24 9.4 9.63 10.08C11.03 11.22 12.42 12.51 13.82 13.6C15.21 14.37 16.61 14.93 18 15.5"); animation-timing-function: linear; }
  25.93% { opacity: 1; d: path("M18 22C18 15.6 18 9.2 18 2.8C18 2.52 17.85 2.26 17.62 2.12C17.38 1.98 17.08 1.99 16.83 2.14C15.57 2.96 14.3 3.85 13.04 4.63C11.77 5.11 10.51 5.25 9.24 5.24C7.98 5.34 6.71 5.74 5.45 6.52C5.17 6.74 5 7.08 5 7.39C5 7.69 5.17 7.91 5.45 7.96C6.84 8.51 8.24 9.53 9.63 10.87C11.03 12.25 12.42 13.32 13.82 13.98C15.21 14.41 16.61 14.87 18 15.5"); animation-timing-function: linear; }
  30% { opacity: 1; d: path("M18 22C18 15.6 18 9.2 18 2.8C18 2.52 17.85 2.25 17.62 2.1C17.38 1.94 17.08 1.92 16.83 2.04C15.57 2.71 14.3 3.59 13.04 4.62C11.77 5.58 10.51 6.25 9.24 6.52C7.98 6.5 6.71 6.42 5.45 6.49C5.17 6.53 5 6.77 5 7.07C5 7.38 5.17 7.71 5.45 7.93C6.84 9.26 8.24 10.75 9.63 12.1C11.03 13.04 12.42 13.52 13.82 13.79C15.21 14.14 16.61 14.75 18 15.5"); animation-timing-function: linear; }
  34.07% { opacity: 1; d: path("M18 22C18 15.6 18 9.2 18 2.8C18 2.52 17.85 2.25 17.62 2.09C17.38 1.93 17.08 1.89 16.83 1.99C15.57 2.48 14.3 3.1 13.04 3.98C11.77 5.09 10.51 6.25 9.24 7.16C7.98 7.67 6.71 7.83 5.45 7.75C5.17 7.71 5 7.88 5 8.19C5 8.49 5.17 8.88 5.45 9.19C6.84 10.67 8.24 11.83 9.63 12.55C11.03 12.81 12.42 12.91 13.82 13.21C15.21 13.84 16.61 14.68 18 15.5"); animation-timing-function: linear; }
  38.15% { opacity: 1; d: path("M18 22C18 15.6 18 9.2 18 2.8C18 2.52 17.85 2.26 17.62 2.11C17.38 1.96 17.08 1.93 16.83 2.04C15.57 2.49 14.3 2.86 13.04 3.35C11.77 4.13 10.51 5.25 9.24 6.53C7.98 7.69 6.71 8.56 5.45 9.04C5.17 9.09 5 9.31 5 9.61C5 9.92 5.17 10.26 5.45 10.48C6.84 11.32 8.24 11.7 9.63 11.76C11.03 11.77 12.42 12.1 13.82 12.83C15.21 13.8 16.61 14.73 18 15.5"); animation-timing-function: linear; }
  42.22% { opacity: 1; d: path("M18 22C18 15.6 18 9.2 18 2.8C18 2.52 17.85 2.27 17.62 2.13C17.38 2 17.08 2 16.83 2.14C15.57 2.73 14.3 3.12 13.04 3.36C11.77 3.66 10.51 4.25 9.24 5.25C7.98 6.53 6.71 7.87 5.45 9.07C5.17 9.29 5 9.62 5 9.93C5 10.23 5.17 10.47 5.45 10.51C6.84 10.57 8.24 10.48 9.63 10.52C11.03 10.98 12.42 11.89 13.82 13.03C15.21 14.06 16.61 14.86 18 15.5"); animation-timing-function: linear; }
  46.3% { opacity: 1; d: path("M18 22C18 15.6 18 9.2 18 2.8C18 2.52 17.85 2.27 17.62 2.14C17.38 2.01 17.08 2.03 16.83 2.19C15.57 2.96 14.3 3.61 13.04 4C11.77 4.15 10.51 4.26 9.24 4.61C7.98 5.36 6.71 6.46 5.45 7.81C5.17 8.12 5 8.51 5 8.81C5 9.12 5.17 9.29 5.45 9.25C6.84 9.17 8.24 9.4 9.63 10.08C11.03 11.22 12.42 12.51 13.82 13.6C15.21 14.37 16.61 14.93 18 15.5"); animation-timing-function: linear; }
  50.37% { opacity: 1; d: path("M18 22C18 15.6 18 9.2 18 2.8C18 2.52 17.85 2.26 17.62 2.12C17.38 1.98 17.08 1.99 16.83 2.14C15.57 2.96 14.3 3.85 13.04 4.63C11.77 5.11 10.51 5.25 9.24 5.24C7.98 5.34 6.71 5.74 5.45 6.52C5.17 6.74 5 7.08 5 7.39C5 7.69 5.17 7.91 5.45 7.96C6.84 8.51 8.24 9.53 9.63 10.87C11.03 12.25 12.42 13.32 13.82 13.98C15.21 14.41 16.61 14.87 18 15.5"); animation-timing-function: linear; }
  54.44% { opacity: 1; d: path("M18 22C18 15.6 18 9.2 18 2.8C18 2.52 17.85 2.25 17.62 2.1C17.38 1.94 17.08 1.92 16.83 2.04C15.57 2.71 14.3 3.59 13.04 4.62C11.77 5.58 10.51 6.25 9.24 6.52C7.98 6.5 6.71 6.42 5.45 6.49C5.17 6.53 5 6.77 5 7.07C5 7.38 5.17 7.71 5.45 7.93C6.84 9.26 8.24 10.75 9.63 12.1C11.03 13.04 12.42 13.52 13.82 13.79C15.21 14.14 16.61 14.75 18 15.5"); animation-timing-function: linear; }
  58.52% { opacity: 1; d: path("M18 22C18 15.6 18 9.2 18 2.8C18 2.52 17.85 2.25 17.62 2.09C17.38 1.93 17.08 1.89 16.83 1.99C15.57 2.48 14.3 3.1 13.04 3.98C11.77 5.09 10.51 6.25 9.24 7.16C7.98 7.67 6.71 7.83 5.45 7.75C5.17 7.71 5 7.88 5 8.19C5 8.49 5.17 8.88 5.45 9.19C6.84 10.67 8.24 11.83 9.63 12.55C11.03 12.81 12.42 12.91 13.82 13.21C15.21 13.84 16.61 14.68 18 15.5"); animation-timing-function: linear; }
  62.59% { opacity: 1; d: path("M18 22C18 15.6 18 9.2 18 2.8C18 2.52 17.85 2.26 17.62 2.11C17.38 1.96 17.08 1.93 16.83 2.04C15.57 2.48 14.3 2.84 13.04 3.32C11.77 4.11 10.51 5.25 9.24 6.55C7.98 7.74 6.71 8.62 5.45 9.1C5.17 9.14 5 9.36 5 9.66C5 9.97 5.17 10.31 5.45 10.54C6.84 11.38 8.24 11.74 9.63 11.78C11.03 11.76 12.42 12.07 13.82 12.81C15.21 13.78 16.61 14.73 18 15.5"); animation-timing-function: linear; }
  66.67% { opacity: 1; d: path("M18 22C18 15.6 18 9.2 18 2.8C18 2.52 17.85 2.27 17.62 2.14C17.38 2.01 17.08 2.02 16.83 2.17C15.57 2.73 14.3 3.01 13.04 3.08C11.77 3.23 10.51 3.8 9.24 4.96C7.98 6.53 6.71 8.19 5.45 9.65C5.17 9.91 5 10.26 5 10.56C5 10.87 5.17 11.08 5.45 11.09C6.84 10.86 8.24 10.42 9.63 10.17C11.03 10.52 12.42 11.53 13.82 12.86C15.21 14.05 16.61 14.88 18 15.5"); animation-timing-function: linear; }
  70.74% { opacity: 1; d: path("M18 22C18 15.6 18 9.2 18 2.8C18 2.52 17.85 2.27 17.62 2.15C17.38 2.03 17.08 2.06 16.83 2.23C15.57 3.08 14.3 3.73 13.04 4C11.77 3.93 10.51 3.8 9.24 4.02C7.98 4.82 6.71 6.14 5.45 7.83C5.17 8.21 5 8.65 5 8.96C5 9.26 5.17 9.38 5.45 9.27C6.84 8.82 8.24 8.84 9.63 9.51C11.03 10.85 12.42 12.41 13.82 13.69C15.21 14.49 16.61 14.99 18 15.5"); animation-timing-function: linear; }
  74.81% { opacity: 1; d: path("M18 22C18 15.6 18 9.2 18 2.8C18 2.52 17.85 2.26 17.62 2.12C17.38 1.99 17.08 2 16.83 2.15C15.57 3.04 14.3 4.03 13.04 4.86C11.77 5.28 10.51 5.26 9.24 5.01C7.98 4.93 6.71 5.24 5.45 6.07C5.17 6.32 5 6.68 5 6.99C5 7.3 5.17 7.49 5.45 7.51C6.84 8.02 8.24 9.15 9.63 10.71C11.03 12.33 12.42 13.54 13.82 14.19C15.21 14.52 16.61 14.9 18 15.5"); animation-timing-function: linear; }
  78.89% { opacity: 1; d: path("M18 22C18 15.6 18 9.2 18 2.8C18 2.52 17.85 2.25 17.62 2.09C17.38 1.94 17.08 1.91 16.83 2.03C15.57 2.71 14.3 3.62 13.04 4.7C11.77 5.7 10.51 6.38 9.24 6.6C7.98 6.5 6.71 6.33 5.45 6.32C5.17 6.36 5 6.58 5 6.89C5 7.2 5.17 7.53 5.45 7.76C6.84 9.18 8.24 10.77 9.63 12.2C11.03 13.17 12.42 13.63 13.82 13.83C15.21 14.15 16.61 14.74 18 15.5"); animation-timing-function: linear; }
  82.96% { opacity: 1; d: path("M18 22C18 15.6 18 9.2 18 2.8C18 2.52 17.85 2.26 17.62 2.1C17.38 1.94 17.08 1.91 16.83 2.02C15.57 2.54 14.3 3.16 13.04 3.98C11.77 4.98 10.51 6 9.24 6.85C7.98 7.39 6.71 7.67 5.45 7.76C5.17 7.76 5 7.96 5 8.26C5 8.57 5.17 8.93 5.45 9.2C6.84 10.48 8.24 11.53 9.63 12.24C11.03 12.61 12.42 12.86 13.82 13.26C15.21 13.9 16.61 14.71 18 15.5"); animation-timing-function: linear; }
  87.04% { opacity: 1; d: path("M18 22C18 15.6 18 9.2 18 2.8C18 2.52 17.85 2.26 17.62 2.11C17.38 1.97 17.08 1.95 16.83 2.07C15.57 2.63 14.3 3.15 13.04 3.72C11.77 4.42 10.51 5.25 9.24 6.15C7.98 7 6.71 7.73 5.45 8.3C5.17 8.4 5 8.65 5 8.96C5 9.27 5.17 9.57 5.45 9.74C6.84 10.5 8.24 11.06 9.63 11.5C11.03 11.91 12.42 12.46 13.82 13.17C15.21 13.98 16.61 14.77 18 15.5"); animation-timing-function: linear; }
  91.11% { opacity: 1; d: path("M18 22C18 15.6 18 9.2 18 2.8C18 2.52 17.85 2.26 17.62 2.12C17.38 1.97 17.08 1.97 16.83 2.1C15.57 2.72 14.3 3.32 13.04 3.9C11.77 4.49 10.51 5.12 9.24 5.8C7.98 6.52 6.71 7.25 5.45 7.95C5.17 8.1 5 8.39 5 8.69C5 9 5.17 9.27 5.45 9.39C6.84 10.01 8.24 10.6 9.63 11.21C11.03 11.87 12.42 12.6 13.82 13.36C15.21 14.1 16.61 14.81 18 15.5"); animation-timing-function: linear; }
  95.19% { opacity: 1; d: path("M18 22C18 15.6 18 9.2 18 2.8C18 2.52 17.85 2.26 17.62 2.12C17.38 1.97 17.08 1.96 16.83 2.09C15.57 2.72 14.3 3.35 13.04 3.99C11.77 4.62 10.51 5.25 9.24 5.88C7.98 6.51 6.71 7.15 5.45 7.78C5.17 7.91 5 8.19 5 8.5C5 8.81 5.17 9.09 5.45 9.22C6.84 9.92 8.24 10.61 9.63 11.31C11.03 12.01 12.42 12.71 13.82 13.41C15.21 14.1 16.61 14.8 18 15.5"); animation-timing-function: linear; }
  95.56% { opacity: 1; d: path("M18 22C18 15.6 18 9.2 18 2.8C18 2.52 17.85 2.26 17.62 2.12C17.38 1.97 17.08 1.96 16.83 2.09C15.57 2.72 14.3 3.35 13.04 3.99C11.77 4.62 10.51 5.25 9.24 5.88C7.98 6.52 6.71 7.15 5.45 7.78C5.17 7.91 5 8.19 5 8.5C5 8.81 5.17 9.09 5.45 9.22C6.84 9.92 8.24 10.62 9.63 11.31C11.03 12.01 12.42 12.71 13.82 13.41C15.21 14.1 16.61 14.8 18 15.5"); animation-timing-function: steps(1, end); }
  95.63%, 100% { opacity: 0; d: path("M18 22C18 15.6 18 9.2 18 2.8C18 2.52 17.85 2.26 17.62 2.12C17.38 1.97 17.08 1.96 16.83 2.09C15.57 2.72 14.3 3.35 13.04 3.99C11.77 4.62 10.51 5.25 9.24 5.88C7.98 6.52 6.71 7.15 5.45 7.78C5.17 7.91 5 8.19 5 8.5C5 8.81 5.17 9.09 5.45 9.22C6.84 9.92 8.24 10.62 9.63 11.31C11.03 12.01 12.42 12.71 13.82 13.41C15.21 14.1 16.61 14.8 18 15.5"); }
}
@keyframes la-flag-triangle-left-playful-ball {
  0% { opacity: 0; transform: translate(-20.7px, 0px); animation-timing-function: steps(1, end); }
  9.63% { opacity: 1; transform: translate(-18.7px, 0px); animation-timing-function: cubic-bezier(.2, .5, .4, 1); }
  41.48% { opacity: 1; transform: translate(-4.1px, 0px); animation-timing-function: linear; }
  51.85% { opacity: 1; transform: translate(-3.6px, 0px); animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  57.78% { opacity: 1; transform: translate(-1.3px, 1px); animation-timing-function: cubic-bezier(.3, .3, .9, .8); }
  63.7% { opacity: 1; transform: translate(0px, 7px); animation-timing-function: steps(1, end); }
  63.78%, 100% { opacity: 0; transform: translate(0px, 7px); }
}
@keyframes la-flag-triangle-left-playful-grow {
  0% { opacity: 0; transform: scaleX(0); animation-timing-function: steps(1, end); }
  4.44% { opacity: 1; transform: scaleX(.1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  19.26%, 77.04% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  88.15% { opacity: 1; transform: scaleX(.2); animation-timing-function: steps(1, end); }
  88.22%, 100% { opacity: 0; transform: scaleX(0); }
}
@media (prefers-reduced-motion: reduce) { .la-flag-triangle-left-playful .la-flag-triangle-left-playful__cloth, .la-flag-triangle-left-playful .la-flag-triangle-left-playful__fx-cloth, .la-flag-triangle-left-playful .la-flag-triangle-left-playful__fx-ball, .la-flag-triangle-left-playful .la-flag-triangle-left-playful__fx-far, .la-flag-triangle-left-playful .la-flag-triangle-left-playful__fx-near { animation: none !important; } }
`

export function FlagTriangleLeftPlayfulIcon({ size = 24, animate, className, ...props }: FlagTriangleLeftPlayfulIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const turfId = `la-flag-triangle-left-playful-turf-${uid}`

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
      className={`la-flag-triangle-left-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={turfId}>
          <rect x="-24" y="-24" width="72" height="47" />
        </clipPath>
      </defs>
      <path className="la-flag-triangle-left-playful__cloth" d="M18 22V2.8a.8.8 0 0 0-1.17-.71L5.45 7.78a.8.8 0 0 0 0 1.44L18 15.5" />
      <path className="la-flag-triangle-left-playful__fx-cloth" d="M18 22C18 15.6 18 9.2 18 2.8C18 2.52 17.85 2.26 17.62 2.12C17.38 1.97 17.08 1.96 16.83 2.09C15.57 2.72 14.3 3.35 13.04 3.99C11.77 4.62 10.51 5.25 9.24 5.88C7.98 6.52 6.71 7.15 5.45 7.78C5.17 7.91 5 8.19 5 8.5C5 8.81 5.17 9.09 5.45 9.22C6.84 9.92 8.24 10.62 9.63 11.31C11.03 12.01 12.42 12.71 13.82 13.41C15.21 14.1 16.61 14.8 18 15.5" />
      <path className="la-flag-triangle-left-playful__fx-far" d="M10.4 22H1" />
      <path className="la-flag-triangle-left-playful__fx-near" d="M21.2 22H23" />
      <g clipPath={`url(#${turfId})`}>
        <circle className="la-flag-triangle-left-playful__fx-ball" fill="currentColor" stroke="none" cx="14.7" cy="19" r="2" />
      </g>
    </svg>
  )
}

export default FlagTriangleLeftPlayfulIcon
