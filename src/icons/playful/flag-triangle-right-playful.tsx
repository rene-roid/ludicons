import { type SVGProps, useId } from 'react'

export interface FlagTriangleRightPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Hole in one: the green spreads out around the pin, the ball drops out of the sky, bounces once and plops straight
// into the hole, and the pennant flaps for joy. Shared by the flags: the wind gets up and real waves run out along
// the cloth from the pole (a stand-in whose path ripples; the pole stands still).
const css = `
.la-flag-triangle-right-playful { overflow: visible; }
.la-flag-triangle-right-playful .la-flag-triangle-right-playful__fx-cloth { opacity: 0; }
.la-flag-triangle-right-playful .la-flag-triangle-right-playful__fx-ball { opacity: 0; }
.la-flag-triangle-right-playful .la-flag-triangle-right-playful__fx-far { opacity: 0; transform-box: view-box; transform-origin: 13px 22px; }
.la-flag-triangle-right-playful .la-flag-triangle-right-playful__fx-near { opacity: 0; transform-box: view-box; transform-origin: 3px 22px; }
.la-flag-triangle-right-playful:hover .la-flag-triangle-right-playful__cloth, .la-flag-triangle-right-playful.la-on .la-flag-triangle-right-playful__cloth { animation: la-flag-triangle-right-playful-swap 1.35s steps(1, end) both; }
.la-flag-triangle-right-playful:hover .la-flag-triangle-right-playful__fx-cloth, .la-flag-triangle-right-playful.la-on .la-flag-triangle-right-playful__fx-cloth { animation: la-flag-triangle-right-playful-wave 1.35s both; }
.la-flag-triangle-right-playful:hover .la-flag-triangle-right-playful__fx-ball, .la-flag-triangle-right-playful.la-on .la-flag-triangle-right-playful__fx-ball { animation: la-flag-triangle-right-playful-ball 1.35s both; }
.la-flag-triangle-right-playful:hover .la-flag-triangle-right-playful__fx-far, .la-flag-triangle-right-playful.la-on .la-flag-triangle-right-playful__fx-far { animation: la-flag-triangle-right-playful-grow 1.35s both; }
.la-flag-triangle-right-playful:hover .la-flag-triangle-right-playful__fx-near, .la-flag-triangle-right-playful.la-on .la-flag-triangle-right-playful__fx-near { animation: la-flag-triangle-right-playful-grow 1.35s both; }
@keyframes la-flag-triangle-right-playful-swap {
  0% { opacity: 1; }
  1.48% { opacity: 0; }
  95.63% { opacity: 1; }
}
@keyframes la-flag-triangle-right-playful-wave {
  0% { opacity: 0; d: path("M6 22C6 15.6 6 9.2 6 2.8C6 2.52 6.15 2.26 6.38 2.12C6.62 1.97 6.92 1.96 7.17 2.09C8.43 2.72 9.7 3.35 10.96 3.99C12.23 4.62 13.49 5.25 14.76 5.88C16.02 6.52 17.29 7.15 18.55 7.78C18.83 7.91 19 8.19 19 8.5C19 8.81 18.83 9.09 18.55 9.22C17.16 9.92 15.76 10.62 14.37 11.31C12.97 12.01 11.58 12.71 10.18 13.41C8.79 14.1 7.39 14.8 6 15.5"); animation-timing-function: steps(1, end); }
  1.48% { opacity: 1; d: path("M6 22C6 15.6 6 9.2 6 2.8C6 2.52 6.15 2.26 6.38 2.12C6.62 1.97 6.92 1.96 7.17 2.09C8.43 2.72 9.7 3.35 10.96 3.99C12.23 4.62 13.49 5.25 14.76 5.88C16.02 6.52 17.29 7.15 18.55 7.78C18.83 7.91 19 8.19 19 8.5C19 8.81 18.83 9.09 18.55 9.22C17.16 9.92 15.76 10.62 14.37 11.31C12.97 12.01 11.58 12.71 10.18 13.41C8.79 14.1 7.39 14.8 6 15.5"); animation-timing-function: linear; }
  5.56% { opacity: 1; d: path("M6 22C6 15.6 6 9.2 6 2.8C6 2.52 6.15 2.26 6.38 2.11C6.62 1.96 6.92 1.95 7.17 2.08C8.43 2.72 9.7 3.4 10.96 4.1C12.23 4.8 13.49 5.44 14.76 6C16.02 6.51 17.29 7.01 18.55 7.54C18.83 7.66 19 7.93 19 8.24C19 8.54 18.83 8.83 18.55 8.98C17.16 9.8 15.76 10.64 14.37 11.46C12.97 12.2 11.58 12.86 10.18 13.48C8.79 14.11 7.39 14.79 6 15.5"); animation-timing-function: linear; }
  9.63% { opacity: 1; d: path("M6 22C6 15.6 6 9.2 6 2.8C6 2.52 6.15 2.26 6.38 2.1C6.62 1.95 6.92 1.92 7.17 2.03C8.43 2.58 9.7 3.21 10.96 3.98C12.23 4.89 13.49 5.82 14.76 6.62C16.02 7.18 17.29 7.54 18.55 7.76C18.83 7.8 19 8.01 19 8.32C19 8.63 18.83 8.97 18.55 9.2C17.16 10.35 15.76 11.31 14.37 12.02C12.97 12.47 11.58 12.83 10.18 13.29C8.79 13.95 7.39 14.73 6 15.5"); animation-timing-function: linear; }
  13.7% { opacity: 1; d: path("M6 22C6 15.6 6 9.2 6 2.8C6 2.52 6.15 2.26 6.38 2.11C6.62 1.96 6.92 1.94 7.17 2.05C8.43 2.51 9.7 2.9 10.96 3.4C12.23 4.17 13.49 5.25 14.76 6.47C16.02 7.59 17.29 8.44 18.55 8.94C18.83 9 19 9.22 19 9.52C19 9.83 18.83 10.17 18.55 10.38C17.16 11.21 15.76 11.61 14.37 11.72C12.97 11.79 11.58 12.15 10.18 12.88C8.79 13.82 7.39 14.74 6 15.5"); animation-timing-function: linear; }
  17.78% { opacity: 1; d: path("M6 22C6 15.6 6 9.2 6 2.8C6 2.52 6.15 2.27 6.38 2.13C6.62 2 6.92 2 7.17 2.14C8.43 2.73 9.7 3.12 10.96 3.36C12.23 3.66 13.49 4.25 14.76 5.25C16.02 6.53 17.29 7.87 18.55 9.07C18.83 9.29 19 9.62 19 9.93C19 10.23 18.83 10.47 18.55 10.51C17.16 10.57 15.76 10.48 14.37 10.52C12.97 10.98 11.58 11.89 10.18 13.03C8.79 14.06 7.39 14.86 6 15.5"); animation-timing-function: linear; }
  21.85% { opacity: 1; d: path("M6 22C6 15.6 6 9.2 6 2.8C6 2.52 6.15 2.27 6.38 2.14C6.62 2.01 6.92 2.03 7.17 2.19C8.43 2.96 9.7 3.61 10.96 4C12.23 4.15 13.49 4.26 14.76 4.61C16.02 5.36 17.29 6.46 18.55 7.81C18.83 8.12 19 8.51 19 8.81C19 9.12 18.83 9.29 18.55 9.25C17.16 9.17 15.76 9.4 14.37 10.08C12.97 11.22 11.58 12.51 10.18 13.6C8.79 14.37 7.39 14.93 6 15.5"); animation-timing-function: linear; }
  25.93% { opacity: 1; d: path("M6 22C6 15.6 6 9.2 6 2.8C6 2.52 6.15 2.26 6.38 2.12C6.62 1.98 6.92 1.99 7.17 2.14C8.43 2.96 9.7 3.85 10.96 4.63C12.23 5.11 13.49 5.25 14.76 5.24C16.02 5.34 17.29 5.74 18.55 6.52C18.83 6.74 19 7.08 19 7.39C19 7.69 18.83 7.91 18.55 7.96C17.16 8.51 15.76 9.53 14.37 10.87C12.97 12.25 11.58 13.32 10.18 13.98C8.79 14.41 7.39 14.87 6 15.5"); animation-timing-function: linear; }
  30% { opacity: 1; d: path("M6 22C6 15.6 6 9.2 6 2.8C6 2.52 6.15 2.25 6.38 2.1C6.62 1.94 6.92 1.92 7.17 2.04C8.43 2.71 9.7 3.59 10.96 4.62C12.23 5.58 13.49 6.25 14.76 6.52C16.02 6.5 17.29 6.42 18.55 6.49C18.83 6.53 19 6.77 19 7.07C19 7.38 18.83 7.71 18.55 7.93C17.16 9.26 15.76 10.75 14.37 12.1C12.97 13.04 11.58 13.52 10.18 13.79C8.79 14.14 7.39 14.75 6 15.5"); animation-timing-function: linear; }
  34.07% { opacity: 1; d: path("M6 22C6 15.6 6 9.2 6 2.8C6 2.52 6.15 2.25 6.38 2.09C6.62 1.93 6.92 1.89 7.17 1.99C8.43 2.48 9.7 3.1 10.96 3.98C12.23 5.09 13.49 6.25 14.76 7.16C16.02 7.67 17.29 7.83 18.55 7.75C18.83 7.71 19 7.88 19 8.19C19 8.49 18.83 8.88 18.55 9.19C17.16 10.67 15.76 11.83 14.37 12.55C12.97 12.81 11.58 12.91 10.18 13.21C8.79 13.84 7.39 14.68 6 15.5"); animation-timing-function: linear; }
  38.15% { opacity: 1; d: path("M6 22C6 15.6 6 9.2 6 2.8C6 2.52 6.15 2.26 6.38 2.11C6.62 1.96 6.92 1.93 7.17 2.04C8.43 2.49 9.7 2.86 10.96 3.35C12.23 4.13 13.49 5.25 14.76 6.53C16.02 7.69 17.29 8.56 18.55 9.04C18.83 9.09 19 9.31 19 9.61C19 9.92 18.83 10.26 18.55 10.48C17.16 11.32 15.76 11.7 14.37 11.76C12.97 11.77 11.58 12.1 10.18 12.83C8.79 13.8 7.39 14.73 6 15.5"); animation-timing-function: linear; }
  42.22% { opacity: 1; d: path("M6 22C6 15.6 6 9.2 6 2.8C6 2.52 6.15 2.27 6.38 2.13C6.62 2 6.92 2 7.17 2.14C8.43 2.73 9.7 3.12 10.96 3.36C12.23 3.66 13.49 4.25 14.76 5.25C16.02 6.53 17.29 7.87 18.55 9.07C18.83 9.29 19 9.62 19 9.93C19 10.23 18.83 10.47 18.55 10.51C17.16 10.57 15.76 10.48 14.37 10.52C12.97 10.98 11.58 11.89 10.18 13.03C8.79 14.06 7.39 14.86 6 15.5"); animation-timing-function: linear; }
  46.3% { opacity: 1; d: path("M6 22C6 15.6 6 9.2 6 2.8C6 2.52 6.15 2.27 6.38 2.14C6.62 2.01 6.92 2.03 7.17 2.19C8.43 2.96 9.7 3.61 10.96 4C12.23 4.15 13.49 4.26 14.76 4.61C16.02 5.36 17.29 6.46 18.55 7.81C18.83 8.12 19 8.51 19 8.81C19 9.12 18.83 9.29 18.55 9.25C17.16 9.17 15.76 9.4 14.37 10.08C12.97 11.22 11.58 12.51 10.18 13.6C8.79 14.37 7.39 14.93 6 15.5"); animation-timing-function: linear; }
  50.37% { opacity: 1; d: path("M6 22C6 15.6 6 9.2 6 2.8C6 2.52 6.15 2.26 6.38 2.12C6.62 1.98 6.92 1.99 7.17 2.14C8.43 2.96 9.7 3.85 10.96 4.63C12.23 5.11 13.49 5.25 14.76 5.24C16.02 5.34 17.29 5.74 18.55 6.52C18.83 6.74 19 7.08 19 7.39C19 7.69 18.83 7.91 18.55 7.96C17.16 8.51 15.76 9.53 14.37 10.87C12.97 12.25 11.58 13.32 10.18 13.98C8.79 14.41 7.39 14.87 6 15.5"); animation-timing-function: linear; }
  54.44% { opacity: 1; d: path("M6 22C6 15.6 6 9.2 6 2.8C6 2.52 6.15 2.25 6.38 2.09C6.62 1.93 6.92 1.91 7.17 2.03C8.43 2.71 9.7 3.64 10.96 4.74C12.23 5.76 13.49 6.44 14.76 6.64C16.02 6.5 17.29 6.29 18.55 6.24C18.83 6.27 19 6.5 19 6.8C19 7.11 18.83 7.44 18.55 7.68C17.16 9.14 15.76 10.77 14.37 12.25C12.97 13.24 11.58 13.68 10.18 13.86C8.79 14.15 7.39 14.74 6 15.5"); animation-timing-function: linear; }
  58.52% { opacity: 1; d: path("M6 22C6 15.6 6 9.2 6 2.8C6 2.52 6.15 2.25 6.38 2.08C6.62 1.91 6.92 1.86 7.17 1.94C8.43 2.37 9.7 2.98 10.96 3.97C12.23 5.31 13.49 6.71 14.76 7.76C16.02 8.22 17.29 8.16 18.55 7.73C18.83 7.62 19 7.73 19 8.04C19 8.35 18.83 8.79 18.55 9.17C17.16 11.02 15.76 12.4 14.37 13.12C12.97 13.18 11.58 13.01 10.18 13.12C8.79 13.71 7.39 14.62 6 15.5"); animation-timing-function: linear; }
  62.59% { opacity: 1; d: path("M6 22C6 15.6 6 9.2 6 2.8C6 2.52 6.15 2.26 6.38 2.11C6.62 1.95 6.92 1.92 7.17 2.02C8.43 2.39 9.7 2.64 10.96 3.07C12.23 3.92 13.49 5.25 14.76 6.8C16.02 8.2 17.29 9.17 18.55 9.59C18.83 9.6 19 9.79 19 10.1C19 10.41 18.83 10.78 18.55 11.03C17.16 11.93 15.76 12.17 14.37 11.95C12.97 11.67 11.58 11.83 10.18 12.58C8.79 13.66 7.39 14.7 6 15.5"); animation-timing-function: linear; }
  66.67% { opacity: 1; d: path("M6 22C6 15.6 6 9.2 6 2.8C6 2.52 6.15 2.27 6.38 2.14C6.62 2.01 6.92 2.02 7.17 2.16C8.43 2.73 9.7 3.05 10.96 3.17C12.23 3.37 13.49 3.96 14.76 5.06C16.02 6.53 17.29 8.09 18.55 9.46C18.83 9.7 19 10.04 19 10.35C19 10.66 18.83 10.88 18.55 10.9C17.16 10.76 15.76 10.44 14.37 10.29C12.97 10.67 11.58 11.65 10.18 12.91C8.79 14.05 7.39 14.88 6 15.5"); animation-timing-function: linear; }
  70.74% { opacity: 1; d: path("M6 22C6 15.6 6 9.2 6 2.8C6 2.52 6.15 2.27 6.38 2.14C6.62 2.02 6.92 2.04 7.17 2.2C8.43 2.99 9.7 3.64 10.96 4C12.23 4.09 13.49 4.13 14.76 4.44C16.02 5.21 17.29 6.37 18.55 7.81C18.83 8.14 19 8.55 19 8.85C19 9.16 18.83 9.31 18.55 9.25C17.16 9.07 15.76 9.25 14.37 9.93C12.97 11.12 11.58 12.48 10.18 13.63C8.79 14.4 7.39 14.94 6 15.5"); animation-timing-function: linear; }
  74.81% { opacity: 1; d: path("M6 22C6 15.6 6 9.2 6 2.8C6 2.52 6.15 2.26 6.38 2.12C6.62 1.98 6.92 1.99 7.17 2.14C8.43 2.96 9.7 3.86 10.96 4.63C12.23 5.11 13.49 5.25 14.76 5.23C16.02 5.33 17.29 5.72 18.55 6.5C18.83 6.72 19 7.07 19 7.37C19 7.68 18.83 7.9 18.55 7.94C17.16 8.5 15.76 9.52 14.37 10.87C12.97 12.25 11.58 13.33 10.18 13.99C8.79 14.41 7.39 14.87 6 15.5"); animation-timing-function: linear; }
  78.89% { opacity: 1; d: path("M6 22C6 15.6 6 9.2 6 2.8C6 2.52 6.15 2.25 6.38 2.1C6.62 1.94 6.92 1.92 7.17 2.04C8.43 2.72 9.7 3.58 10.96 4.59C12.23 5.53 13.49 6.2 14.76 6.49C16.02 6.5 17.29 6.46 18.55 6.55C18.83 6.6 19 6.84 19 7.14C19 7.45 18.83 7.77 18.55 7.99C17.16 9.3 15.76 10.74 14.37 12.06C12.97 12.99 11.58 13.48 10.18 13.77C8.79 14.14 7.39 14.75 6 15.5"); animation-timing-function: linear; }
  82.96% { opacity: 1; d: path("M6 22C6 15.6 6 9.2 6 2.8C6 2.52 6.15 2.26 6.38 2.1C6.62 1.94 6.92 1.91 7.17 2.02C8.43 2.55 9.7 3.17 10.96 3.98C12.23 4.96 13.49 5.97 14.76 6.81C16.02 7.35 17.29 7.64 18.55 7.76C18.83 7.77 19 7.97 19 8.27C19 8.58 18.83 8.94 18.55 9.2C17.16 10.46 15.76 11.49 14.37 12.2C12.97 12.59 11.58 12.86 10.18 13.26C8.79 13.91 7.39 14.71 6 15.5"); animation-timing-function: linear; }
  87.04% { opacity: 1; d: path("M6 22C6 15.6 6 9.2 6 2.8C6 2.52 6.15 2.26 6.38 2.11C6.62 1.97 6.92 1.95 7.17 2.07C8.43 2.63 9.7 3.15 10.96 3.72C12.23 4.42 13.49 5.25 14.76 6.15C16.02 7 17.29 7.73 18.55 8.3C18.83 8.4 19 8.65 19 8.96C19 9.27 18.83 9.57 18.55 9.74C17.16 10.5 15.76 11.06 14.37 11.5C12.97 11.91 11.58 12.46 10.18 13.17C8.79 13.98 7.39 14.77 6 15.5"); animation-timing-function: linear; }
  91.11% { opacity: 1; d: path("M6 22C6 15.6 6 9.2 6 2.8C6 2.52 6.15 2.26 6.38 2.12C6.62 1.97 6.92 1.97 7.17 2.1C8.43 2.72 9.7 3.32 10.96 3.9C12.23 4.49 13.49 5.12 14.76 5.8C16.02 6.52 17.29 7.25 18.55 7.95C18.83 8.1 19 8.39 19 8.69C19 9 18.83 9.27 18.55 9.39C17.16 10.01 15.76 10.6 14.37 11.21C12.97 11.87 11.58 12.6 10.18 13.36C8.79 14.1 7.39 14.81 6 15.5"); animation-timing-function: linear; }
  95.19% { opacity: 1; d: path("M6 22C6 15.6 6 9.2 6 2.8C6 2.52 6.15 2.26 6.38 2.12C6.62 1.97 6.92 1.96 7.17 2.09C8.43 2.72 9.7 3.35 10.96 3.99C12.23 4.62 13.49 5.25 14.76 5.88C16.02 6.51 17.29 7.15 18.55 7.78C18.83 7.91 19 8.19 19 8.5C19 8.81 18.83 9.09 18.55 9.22C17.16 9.92 15.76 10.61 14.37 11.31C12.97 12.01 11.58 12.71 10.18 13.41C8.79 14.1 7.39 14.8 6 15.5"); animation-timing-function: linear; }
  95.56% { opacity: 1; d: path("M6 22C6 15.6 6 9.2 6 2.8C6 2.52 6.15 2.26 6.38 2.12C6.62 1.97 6.92 1.96 7.17 2.09C8.43 2.72 9.7 3.35 10.96 3.99C12.23 4.62 13.49 5.25 14.76 5.88C16.02 6.52 17.29 7.15 18.55 7.78C18.83 7.91 19 8.19 19 8.5C19 8.81 18.83 9.09 18.55 9.22C17.16 9.92 15.76 10.62 14.37 11.31C12.97 12.01 11.58 12.71 10.18 13.41C8.79 14.1 7.39 14.8 6 15.5"); animation-timing-function: steps(1, end); }
  95.63%, 100% { opacity: 0; d: path("M6 22C6 15.6 6 9.2 6 2.8C6 2.52 6.15 2.26 6.38 2.12C6.62 1.97 6.92 1.96 7.17 2.09C8.43 2.72 9.7 3.35 10.96 3.99C12.23 4.62 13.49 5.25 14.76 5.88C16.02 6.52 17.29 7.15 18.55 7.78C18.83 7.91 19 8.19 19 8.5C19 8.81 18.83 9.09 18.55 9.22C17.16 9.92 15.76 10.62 14.37 11.31C12.97 12.01 11.58 12.71 10.18 13.41C8.79 14.1 7.39 14.8 6 15.5"); }
}
@keyframes la-flag-triangle-right-playful-ball {
  0% { opacity: 0; transform: translate(22.7px, -23px); animation-timing-function: steps(1, end); }
  11.11% { opacity: 1; transform: translate(22.7px, -23px); animation-timing-function: linear; }
  13.33% { opacity: 1; transform: translate(21.37px, -21.23px); animation-timing-function: linear; }
  15.56% { opacity: 1; transform: translate(20.03px, -19.27px); animation-timing-function: linear; }
  17.78% { opacity: 1; transform: translate(18.7px, -17.11px); animation-timing-function: linear; }
  20% { opacity: 1; transform: translate(17.37px, -14.75px); animation-timing-function: linear; }
  22.22% { opacity: 1; transform: translate(16.03px, -12.2px); animation-timing-function: linear; }
  24.44% { opacity: 1; transform: translate(14.7px, -9.44px); animation-timing-function: linear; }
  26.67% { opacity: 1; transform: translate(13.37px, -6.49px); animation-timing-function: linear; }
  28.89% { opacity: 1; transform: translate(12.03px, -3.35px); animation-timing-function: linear; }
  31.11% { opacity: 1; transform: translate(10.7px, 0px); animation-timing-function: linear; }
  33.33% { opacity: 1; transform: translate(9.24px, -1.22px); animation-timing-function: linear; }
  35.56% { opacity: 1; transform: translate(7.78px, -2.06px); animation-timing-function: linear; }
  37.78% { opacity: 1; transform: translate(6.32px, -2.51px); animation-timing-function: linear; }
  40% { opacity: 1; transform: translate(4.86px, -2.58px); animation-timing-function: linear; }
  42.22% { opacity: 1; transform: translate(3.4px, -2.26px); animation-timing-function: linear; }
  44.44% { opacity: 1; transform: translate(1.95px, -1.55px); animation-timing-function: linear; }
  46.67% { opacity: 1; transform: translate(0.49px, -0.45px); animation-timing-function: linear; }
  47.41% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: cubic-bezier(.4, .2, .9, .8); }
  54.07% { opacity: 1; transform: translate(0px, 7px); animation-timing-function: steps(1, end); }
  54.15%, 100% { opacity: 0; transform: translate(0px, 7px); }
}
@keyframes la-flag-triangle-right-playful-grow {
  0% { opacity: 0; transform: scaleX(0); animation-timing-function: steps(1, end); }
  4.44% { opacity: 1; transform: scaleX(.1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  19.26%, 77.04% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  88.15% { opacity: 1; transform: scaleX(.2); animation-timing-function: steps(1, end); }
  88.22%, 100% { opacity: 0; transform: scaleX(0); }
}
@media (prefers-reduced-motion: reduce) { .la-flag-triangle-right-playful .la-flag-triangle-right-playful__cloth, .la-flag-triangle-right-playful .la-flag-triangle-right-playful__fx-cloth, .la-flag-triangle-right-playful .la-flag-triangle-right-playful__fx-ball, .la-flag-triangle-right-playful .la-flag-triangle-right-playful__fx-far, .la-flag-triangle-right-playful .la-flag-triangle-right-playful__fx-near { animation: none !important; } }
`

export function FlagTriangleRightPlayfulIcon({ size = 24, animate, className, ...props }: FlagTriangleRightPlayfulIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const turfId = `la-flag-triangle-right-playful-turf-${uid}`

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
      className={`la-flag-triangle-right-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={turfId}>
          <rect x="-24" y="-24" width="72" height="47" />
        </clipPath>
      </defs>
      <path className="la-flag-triangle-right-playful__cloth" d="M6 22V2.8a.8.8 0 0 1 1.17-.71l11.38 5.69a.8.8 0 0 1 0 1.44L6 15.5" />
      <path className="la-flag-triangle-right-playful__fx-cloth" d="M6 22C6 15.6 6 9.2 6 2.8C6 2.52 6.15 2.26 6.38 2.12C6.62 1.97 6.92 1.96 7.17 2.09C8.43 2.72 9.7 3.35 10.96 3.99C12.23 4.62 13.49 5.25 14.76 5.88C16.02 6.52 17.29 7.15 18.55 7.78C18.83 7.91 19 8.19 19 8.5C19 8.81 18.83 9.09 18.55 9.22C17.16 9.92 15.76 10.62 14.37 11.31C12.97 12.01 11.58 12.71 10.18 13.41C8.79 14.1 7.39 14.8 6 15.5" />
      <path className="la-flag-triangle-right-playful__fx-far" d="M13.6 22H23" />
      <path className="la-flag-triangle-right-playful__fx-near" d="M2.8 22H1" />
      <g clipPath={`url(#${turfId})`}>
        <circle className="la-flag-triangle-right-playful__fx-ball" fill="currentColor" stroke="none" cx="9.3" cy="19" r="2" />
      </g>
    </svg>
  )
}

export default FlagTriangleRightPlayfulIcon
