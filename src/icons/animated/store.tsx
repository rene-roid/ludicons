import { type SVGProps, useId } from 'react'

export interface StoreIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Opening time: the shop is shut with its awning rolled up under the roof and the shutter down; then the shutter
// runs up and the awning is wound out over the pavement, striped, and hangs there: come in. The stripes run up again
// and it is the plain awning.
const css = `
.la-store .la-store__fx-stripes { opacity: 0; }
.la-store .la-store__fx-stripes { opacity: 0; }
.la-store .la-store__fx-post { opacity: 0; }
.la-store .la-store__fx-shutter { opacity: 0; transform: translateY(-7px); }
.la-store:hover .la-store__awning, .la-store.la-on .la-store__awning { animation: la-store-roll 1.25s both; }
.la-store:hover .la-store__fx-stripes, .la-store.la-on .la-store__fx-stripes { animation: la-store-stripes-show 1.25s both, la-store-stripes 1.25s both, la-store-reel 1.25s both; }
.la-store:hover .la-store__front, .la-store.la-on .la-store__front { animation: la-store-front 1.25s both; }
.la-store:hover .la-store__fx-post, .la-store.la-on .la-store__fx-post { animation: la-store-post-show 1.25s both; }
.la-store:hover .la-store__fx-shutter, .la-store.la-on .la-store__fx-shutter { animation: la-store-shutter 1.25s both; }
@keyframes la-store-roll {
  0% { d: path("M17.77 10.31C17.34 9.9 16.66 9.9 16.23 10.31C15.26 11.23 13.74 11.23 12.77 10.31C12.34 9.9 11.66 9.9 11.23 10.31C10.26 11.23 8.74 11.23 7.77 10.31C7.34 9.9 6.66 9.9 6.23 10.31C5.29 11.2 3.84 11.23 2.87 10.4C1.89 9.56 1.71 8.11 2.46 7.06C3.42 5.67 4.38 4.27 5.34 2.88C5.72 2.33 6.34 2 7 2C10.33 2 13.67 2 17 2C17.66 2 18.28 2.33 18.65 2.87C19.62 4.27 20.58 5.67 21.55 7.07C22.29 8.12 22.11 9.56 21.13 10.4C20.16 11.24 18.7 11.2 17.77 10.31"); animation-timing-function: linear; }
  1.6% { d: path("M17.77 10.31C17.34 9.9 16.66 9.9 16.23 10.31C15.26 11.23 13.74 11.23 12.77 10.31C12.34 9.9 11.66 9.9 11.23 10.31C10.26 11.23 8.74 11.23 7.77 10.31C7.34 9.9 6.66 9.9 6.23 10.31C5.29 11.2 3.84 11.23 2.87 10.4C1.89 9.56 1.71 8.11 2.46 7.06C3.42 5.67 4.38 4.27 5.34 2.88C5.72 2.33 6.34 2 7 2C10.33 2 13.67 2 17 2C17.66 2 18.28 2.33 18.65 2.87C19.62 4.27 20.58 5.67 21.55 7.07C22.29 8.12 22.11 9.56 21.13 10.4C20.16 11.24 18.7 11.2 17.77 10.31"); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  20.8% { d: path("M17.77 3.5C17.34 3.42 16.66 3.42 16.23 3.5C15.26 3.66 13.74 3.66 12.77 3.5C12.34 3.42 11.66 3.42 11.23 3.5C10.26 3.66 8.74 3.66 7.77 3.5C7.34 3.42 6.66 3.42 6.23 3.5C5.29 3.66 3.84 3.66 2.87 3.51C1.89 3.36 1.71 3.1 2.46 2.91C3.42 2.66 4.38 2.41 5.34 2.16C5.72 2.06 6.34 2 7 2C10.33 2 13.67 2 17 2C17.66 2 18.28 2.06 18.65 2.16C19.62 2.41 20.58 2.66 21.55 2.91C22.29 3.1 22.11 3.36 21.13 3.51C20.16 3.66 18.7 3.66 17.77 3.5"); animation-timing-function: linear; }
  34.4% { d: path("M17.77 3.5C17.34 3.42 16.66 3.42 16.23 3.5C15.26 3.66 13.74 3.66 12.77 3.5C12.34 3.42 11.66 3.42 11.23 3.5C10.26 3.66 8.74 3.66 7.77 3.5C7.34 3.42 6.66 3.42 6.23 3.5C5.29 3.66 3.84 3.66 2.87 3.51C1.89 3.36 1.71 3.1 2.46 2.91C3.42 2.66 4.38 2.41 5.34 2.16C5.72 2.06 6.34 2 7 2C10.33 2 13.67 2 17 2C17.66 2 18.28 2.06 18.65 2.16C19.62 2.41 20.58 2.66 21.55 2.91C22.29 3.1 22.11 3.36 21.13 3.51C20.16 3.66 18.7 3.66 17.77 3.5"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  57.6%, 100% { d: path("M17.77 10.31C17.34 9.9 16.66 9.9 16.23 10.31C15.26 11.23 13.74 11.23 12.77 10.31C12.34 9.9 11.66 9.9 11.23 10.31C10.26 11.23 8.74 11.23 7.77 10.31C7.34 9.9 6.66 9.9 6.23 10.31C5.29 11.2 3.84 11.23 2.87 10.4C1.89 9.56 1.71 8.11 2.46 7.06C3.42 5.67 4.38 4.27 5.34 2.88C5.72 2.33 6.34 2 7 2C10.33 2 13.67 2 17 2C17.66 2 18.28 2.33 18.65 2.87C19.62 4.27 20.58 5.67 21.55 7.07C22.29 8.12 22.11 9.56 21.13 10.4C20.16 11.24 18.7 11.2 17.77 10.31"); }
}
@keyframes la-store-stripes-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  33.6% { opacity: 1; animation-timing-function: steps(1, end); }
  94.4%, 100% { opacity: 0; }
}
@keyframes la-store-stripes {
  0% { d: path("M7.1 3.42C8.3 3.66 10.9 3.66 12 3.44C12 2.96 12 2.48 12 2C11 2 10 2 9 2ZM17 3.44C18.2 3.67 20.8 3.66 21.9 3.35C22.5 3.17 22 3.01 21.5 2.92C20.53 2.67 19.57 2.41 18.6 2.16C18.2 2.04 17.7 2 17 2C16.33 2 15.67 2 15 2Z"); animation-timing-function: linear; }
  34.4% { d: path("M7.1 3.42C8.3 3.66 10.9 3.66 12 3.44C12 2.96 12 2.48 12 2C11 2 10 2 9 2ZM17 3.44C18.2 3.67 20.8 3.66 21.9 3.35C22.5 3.17 22 3.01 21.5 2.92C20.53 2.67 19.57 2.41 18.6 2.16C18.2 2.04 17.7 2 17 2C16.33 2 15.67 2 15 2Z"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  57.6%, 100% { d: path("M7.1 9.9C8.3 11.2 10.9 11.2 12 10C12 7.33 12 4.67 12 2C11 2 10 2 9 2ZM17 10C18.2 11.3 20.8 11.2 21.9 9.5C22.5 8.5 22 7.6 21.5 7.1C20.53 5.7 19.57 4.3 18.6 2.9C18.2 2.2 17.7 2 17 2C16.33 2 15.67 2 15 2Z"); }
}
@keyframes la-store-reel {
  0% { transform: none; animation-timing-function: linear; }
  74.4% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  92% { transform: translate(0px, -11px); animation-timing-function: steps(1, end); }
  96%, 100% { transform: none; }
}
@keyframes la-store-front {
  0% { transform: none; animation-timing-function: linear; }
  1.6% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  20.8% { transform: translate(0px, -7.38px); animation-timing-function: linear; }
  34.4% { transform: translate(0px, -7.38px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  57.6%, 100% { transform: none; }
}
@keyframes la-store-post-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1.28% { opacity: 1; animation-timing-function: steps(1, end); }
  59.2%, 100% { opacity: 0; }
}
@keyframes la-store-shutter {
  0% { opacity: 1; transform: translate(0px, -7px); animation-timing-function: linear; }
  4.8% { opacity: 1; transform: translate(0px, -7px); animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  21.6% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: linear; }
  32% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  48%, 100% { opacity: 1; transform: translate(0px, -7px); }
}
@media (prefers-reduced-motion: reduce) { .la-store .la-store__awning, .la-store .la-store__fx-stripes, .la-store .la-store__front, .la-store .la-store__fx-post, .la-store .la-store__fx-shutter { animation: none !important; } }
`

export function StoreIcon({ size = 24, animate, className, ...props }: StoreIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-store${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-store-cloth-${uid}`}>
          <path className="la-store__awning" d="M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244" />
        </clipPath>
        <clipPath id={`la-store-below-${uid}`}>
          <path className="la-store__front" d="M0 11h24v13H0z" />
        </clipPath>
        <clipPath id={`la-store-door-${uid}`}>
          <path d="M9 22v-6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v6z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#la-store-door-${uid})`}>
        <path className="la-store__fx-shutter" fill="currentColor" stroke="none" d="M9 14h6v8H9z" />
      </g>
      <path d="M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5" />
      <g clipPath={`url(#la-store-cloth-${uid})`}>
        <path className="la-store__fx-stripes" fill="currentColor" stroke="none" d="M7.1 9.9C8.3 11.2 10.9 11.2 12 10L12 2L9 2zM17 10C18.2 11.3 20.8 11.2 21.9 9.5C22.5 8.5 22 7.6 21.5 7.1L18.6 2.9C18.2 2.2 17.7 2 17 2L15 2z" />
      </g>
      <path className="la-store__awning" d="M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244" />
      <g clipPath={`url(#la-store-below-${uid})`}>
        <path className="la-store__fx-post" d="M4 11V4M20 11V4" />
      </g>
      <path d="M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05" />
    </svg>
  )
}

export default StoreIcon
