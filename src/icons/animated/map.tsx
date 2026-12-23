import type { SVGProps } from 'react'

export interface MapIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The map folds along its creases: the panels close up like an accordion, right to left, the zigzag getting
// steeper, and it is snapped open again. While it folds, the outline is swapped for its own pieces: the side edges
// and creases slide, and each slanted edge stays attached to the lines it joins (poses sampled every 2%).
const css = `
.la-map .la-map__fx-fold, .la-map .la-map__fx-left, .la-map .la-map__fx-right, .la-map .la-map__fx-pl, .la-map .la-map__fx-pm, .la-map .la-map__fx-pr { opacity: 0; }
.la-map .la-map__fx-pl, .la-map .la-map__fx-pm { transform-box: view-box; transform-origin: 9px 0; }
.la-map .la-map__fx-pr { transform-box: view-box; transform-origin: 15px 0; }
.la-map:hover .la-map__sheet, .la-map.la-on .la-map__sheet { animation: la-map-hide 1s both; }
.la-map:hover .la-map__fx-fold, .la-map.la-on .la-map__fx-fold { animation: la-map-show 1s both; }
.la-map:hover .la-map__crease1, .la-map.la-on .la-map__crease1 { animation: la-map-c1 1s both; }
.la-map:hover .la-map__crease2, .la-map.la-on .la-map__crease2 { animation: la-map-c2 1s both; }
.la-map:hover .la-map__fx-left, .la-map.la-on .la-map__fx-left { animation: la-map-left 1s both; }
.la-map:hover .la-map__fx-right, .la-map.la-on .la-map__fx-right { animation: la-map-right 1s both; }
.la-map:hover .la-map__fx-pl, .la-map.la-on .la-map__fx-pl { animation: la-map-pl 1s both; }
.la-map:hover .la-map__fx-pm, .la-map.la-on .la-map__fx-pm { animation: la-map-pm 1s both; }
.la-map:hover .la-map__fx-pr, .la-map.la-on .la-map__fx-pr { animation: la-map-pr 1s both; }
@keyframes la-map-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  .1%, 88% { opacity: 0; animation-timing-function: steps(1, end); }
  88.1%, 100% { opacity: 1; }
}
@keyframes la-map-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  .1%, 88% { opacity: 1; animation-timing-function: steps(1, end); }
  88.1%, 100% { opacity: 0; }
}
@keyframes la-map-c1 {
  0% { transform: none; animation-timing-function: linear; }
  2% { transform: translate(0.008px, 0px); animation-timing-function: linear; }
  4% { transform: translate(0.038px, -0.002px); animation-timing-function: linear; }
  6% { transform: translate(0.112px, -0.017px); animation-timing-function: linear; }
  8% { transform: translate(0.24px, -0.055px); animation-timing-function: linear; }
  10% { transform: translate(0.424px, -0.121px); animation-timing-function: linear; }
  12% { transform: translate(0.644px, -0.226px); animation-timing-function: linear; }
  14% { transform: translate(0.848px, -0.364px); animation-timing-function: linear; }
  16% { transform: translate(0.983px, -0.506px); animation-timing-function: linear; }
  18% { transform: translate(1.039px, -0.624px); animation-timing-function: linear; }
  20% { transform: translate(1.054px, -0.713px); animation-timing-function: linear; }
  22% { transform: translate(1.056px, -0.778px); animation-timing-function: linear; }
  24% { transform: translate(1.053px, -0.825px); animation-timing-function: linear; }
  26% { transform: translate(1.047px, -0.858px); animation-timing-function: linear; }
  28% { transform: translate(1.038px, -0.88px); animation-timing-function: linear; }
  30% { transform: translate(1.025px, -0.893px); animation-timing-function: linear; }
  32% { transform: translate(1.013px, -0.899px); animation-timing-function: linear; }
  34% { transform: translate(1.003px, -0.9px); animation-timing-function: linear; }
  36% { transform: translate(1px, -0.9px); animation-timing-function: linear; }
  38% { transform: translate(1px, -0.9px); animation-timing-function: linear; }
  40% { transform: translate(1px, -0.9px); animation-timing-function: linear; }
  42% { transform: translate(1px, -0.9px); animation-timing-function: linear; }
  44% { transform: translate(1px, -0.9px); animation-timing-function: linear; }
  46% { transform: translate(1px, -0.9px); animation-timing-function: linear; }
  48% { transform: translate(1px, -0.9px); animation-timing-function: linear; }
  50% { transform: translate(1.102px, -0.877px); animation-timing-function: linear; }
  52% { transform: translate(1.156px, -0.825px); animation-timing-function: linear; }
  54% { transform: translate(1.155px, -0.734px); animation-timing-function: linear; }
  56% { transform: translate(1.068px, -0.613px); animation-timing-function: linear; }
  58% { transform: translate(0.914px, -0.491px); animation-timing-function: linear; }
  60% { transform: translate(0.743px, -0.388px); animation-timing-function: linear; }
  62% { transform: translate(0.59px, -0.305px); animation-timing-function: linear; }
  64% { transform: translate(0.467px, -0.239px); animation-timing-function: linear; }
  66% { transform: translate(0.368px, -0.185px); animation-timing-function: linear; }
  68% { transform: translate(0.289px, -0.142px); animation-timing-function: linear; }
  70% { transform: translate(0.226px, -0.108px); animation-timing-function: linear; }
  72% { transform: translate(0.174px, -0.079px); animation-timing-function: linear; }
  74% { transform: translate(0.131px, -0.057px); animation-timing-function: linear; }
  76% { transform: translate(0.097px, -0.039px); animation-timing-function: linear; }
  78% { transform: translate(0.068px, -0.025px); animation-timing-function: linear; }
  80% { transform: translate(0.046px, -0.014px); animation-timing-function: linear; }
  82% { transform: translate(0.028px, -0.007px); animation-timing-function: linear; }
  84% { transform: translate(0.014px, -0.002px); animation-timing-function: linear; }
  86% { transform: translate(0.005px, 0px); animation-timing-function: linear; }
  88%, 100% { transform: none; animation-timing-function: linear; }
}
@keyframes la-map-c2 {
  0% { transform: none; animation-timing-function: linear; }
  2% { transform: translate(0.008px, 0px); animation-timing-function: linear; }
  4% { transform: translate(0.035px, 0.002px); animation-timing-function: linear; }
  6% { transform: translate(0.074px, 0.017px); animation-timing-function: linear; }
  8% { transform: translate(0.119px, 0.055px); animation-timing-function: linear; }
  10% { transform: translate(0.154px, 0.121px); animation-timing-function: linear; }
  12% { transform: translate(0.141px, 0.226px); animation-timing-function: linear; }
  14% { transform: translate(0.039px, 0.364px); animation-timing-function: linear; }
  16% { transform: translate(-0.141px, 0.506px); animation-timing-function: linear; }
  18% { transform: translate(-0.347px, 0.624px); animation-timing-function: linear; }
  20% { transform: translate(-0.531px, 0.713px); animation-timing-function: linear; }
  22% { transform: translate(-0.674px, 0.778px); animation-timing-function: linear; }
  24% { transform: translate(-0.781px, 0.825px); animation-timing-function: linear; }
  26% { transform: translate(-0.86px, 0.858px); animation-timing-function: linear; }
  28% { transform: translate(-0.918px, 0.88px); animation-timing-function: linear; }
  30% { transform: translate(-0.96px, 0.893px); animation-timing-function: linear; }
  32% { transform: translate(-0.986px, 0.899px); animation-timing-function: linear; }
  34% { transform: translate(-0.997px, 0.9px); animation-timing-function: linear; }
  36% { transform: translate(-1px, 0.9px); animation-timing-function: linear; }
  38% { transform: translate(-1px, 0.9px); animation-timing-function: linear; }
  40% { transform: translate(-1px, 0.9px); animation-timing-function: linear; }
  42% { transform: translate(-1px, 0.9px); animation-timing-function: linear; }
  44% { transform: translate(-1px, 0.9px); animation-timing-function: linear; }
  46% { transform: translate(-1px, 0.9px); animation-timing-function: linear; }
  48% { transform: translate(-1px, 0.9px); animation-timing-function: linear; }
  50% { transform: translate(-0.847px, 0.877px); animation-timing-function: linear; }
  52% { transform: translate(-0.679px, 0.825px); animation-timing-function: linear; }
  54% { transform: translate(-0.477px, 0.734px); animation-timing-function: linear; }
  56% { transform: translate(-0.294px, 0.613px); animation-timing-function: linear; }
  58% { transform: translate(-0.177px, 0.491px); animation-timing-function: linear; }
  60% { transform: translate(-0.12px, 0.388px); animation-timing-function: linear; }
  62% { transform: translate(-0.088px, 0.305px); animation-timing-function: linear; }
  64% { transform: translate(-0.064px, 0.239px); animation-timing-function: linear; }
  66% { transform: translate(-0.044px, 0.185px); animation-timing-function: linear; }
  68% { transform: translate(-0.027px, 0.142px); animation-timing-function: linear; }
  70% { transform: translate(-0.013px, 0.108px); animation-timing-function: linear; }
  72% { transform: translate(-0.003px, 0.079px); animation-timing-function: linear; }
  74% { transform: translate(0.005px, 0.057px); animation-timing-function: linear; }
  76% { transform: translate(0.01px, 0.039px); animation-timing-function: linear; }
  78% { transform: translate(0.013px, 0.025px); animation-timing-function: linear; }
  80% { transform: translate(0.014px, 0.014px); animation-timing-function: linear; }
  82% { transform: translate(0.012px, 0.007px); animation-timing-function: linear; }
  84% { transform: translate(0.009px, 0.002px); animation-timing-function: linear; }
  86% { transform: translate(0.005px, 0px); animation-timing-function: linear; }
  88%, 100% { transform: none; animation-timing-function: linear; }
}
@keyframes la-map-left {
  0% { transform: none; opacity: 1; animation-timing-function: linear; }
  2% { transform: translate(0.008px, 0px); animation-timing-function: linear; }
  4% { transform: translate(0.038px, 0px); animation-timing-function: linear; }
  6% { transform: translate(0.112px, 0px); animation-timing-function: linear; }
  8% { transform: translate(0.256px, 0.003px); animation-timing-function: linear; }
  10% { transform: translate(0.496px, 0.015px); animation-timing-function: linear; }
  12% { transform: translate(0.83px, 0.037px); animation-timing-function: linear; }
  14% { transform: translate(1.224px, 0.075px); animation-timing-function: linear; }
  16% { transform: translate(1.633px, 0.13px); animation-timing-function: linear; }
  18% { transform: translate(2.01px, 0.194px); animation-timing-function: linear; }
  20% { transform: translate(2.317px, 0.253px); animation-timing-function: linear; }
  22% { transform: translate(2.548px, 0.299px); animation-timing-function: linear; }
  24% { transform: translate(2.716px, 0.333px); animation-timing-function: linear; }
  26% { transform: translate(2.833px, 0.357px); animation-timing-function: linear; }
  28% { transform: translate(2.912px, 0.375px); animation-timing-function: linear; }
  30% { transform: translate(2.96px, 0.387px); animation-timing-function: linear; }
  32% { transform: translate(2.986px, 0.395px); animation-timing-function: linear; }
  34% { transform: translate(2.997px, 0.399px); animation-timing-function: linear; }
  36% { transform: translate(3px, 0.4px); animation-timing-function: linear; }
  38% { transform: translate(3px, 0.4px); animation-timing-function: linear; }
  40% { transform: translate(3px, 0.4px); animation-timing-function: linear; }
  42% { transform: translate(3px, 0.4px); animation-timing-function: linear; }
  44% { transform: translate(3px, 0.4px); animation-timing-function: linear; }
  46% { transform: translate(3px, 0.4px); animation-timing-function: linear; }
  48% { transform: translate(3px, 0.4px); animation-timing-function: linear; }
  50% { transform: translate(2.847px, 0.349px); animation-timing-function: linear; }
  52% { transform: translate(2.657px, 0.3px); animation-timing-function: linear; }
  54% { transform: translate(2.378px, 0.245px); animation-timing-function: linear; }
  56% { transform: translate(2.039px, 0.194px); animation-timing-function: linear; }
  58% { transform: translate(1.679px, 0.153px); animation-timing-function: linear; }
  60% { transform: translate(1.343px, 0.12px); animation-timing-function: linear; }
  62% { transform: translate(1.059px, 0.094px); animation-timing-function: linear; }
  64% { transform: translate(0.829px, 0.072px); animation-timing-function: linear; }
  66% { transform: translate(0.644px, 0.055px); animation-timing-function: linear; }
  68% { transform: translate(0.495px, 0.041px); animation-timing-function: linear; }
  70% { transform: translate(0.375px, 0.03px); animation-timing-function: linear; }
  72% { transform: translate(0.278px, 0.021px); animation-timing-function: linear; }
  74% { transform: translate(0.201px, 0.014px); animation-timing-function: linear; }
  76% { transform: translate(0.139px, 0.009px); animation-timing-function: linear; }
  78% { transform: translate(0.092px, 0.005px); animation-timing-function: linear; }
  80% { transform: translate(0.056px, 0.002px); animation-timing-function: linear; }
  82% { transform: translate(0.03px, 0px); animation-timing-function: linear; }
  84% { transform: translate(0.014px, 0px); animation-timing-function: linear; }
  86% { transform: translate(0.005px, 0px); animation-timing-function: linear; }
  88%, 100% { transform: none; opacity: 1; animation-timing-function: linear; }
}
@keyframes la-map-right {
  0% { transform: none; opacity: 1; animation-timing-function: linear; }
  2% { transform: translate(-0.008px, -0.004px); animation-timing-function: linear; }
  4% { transform: translate(-0.038px, -0.018px); animation-timing-function: linear; }
  6% { transform: translate(-0.112px, -0.046px); animation-timing-function: linear; }
  8% { transform: translate(-0.256px, -0.094px); animation-timing-function: linear; }
  10% { transform: translate(-0.496px, -0.163px); animation-timing-function: linear; }
  12% { transform: translate(-0.83px, -0.243px); animation-timing-function: linear; }
  14% { transform: translate(-1.224px, -0.316px); animation-timing-function: linear; }
  16% { transform: translate(-1.633px, -0.373px); animation-timing-function: linear; }
  18% { transform: translate(-2.01px, -0.416px); animation-timing-function: linear; }
  20% { transform: translate(-2.317px, -0.447px); animation-timing-function: linear; }
  22% { transform: translate(-2.548px, -0.469px); animation-timing-function: linear; }
  24% { transform: translate(-2.716px, -0.484px); animation-timing-function: linear; }
  26% { transform: translate(-2.833px, -0.493px); animation-timing-function: linear; }
  28% { transform: translate(-2.912px, -0.498px); animation-timing-function: linear; }
  30% { transform: translate(-2.96px, -0.5px); animation-timing-function: linear; }
  32% { transform: translate(-2.986px, -0.5px); animation-timing-function: linear; }
  34% { transform: translate(-2.997px, -0.5px); animation-timing-function: linear; }
  36% { transform: translate(-3px, -0.5px); animation-timing-function: linear; }
  38% { transform: translate(-3px, -0.5px); animation-timing-function: linear; }
  40% { transform: translate(-3px, -0.5px); animation-timing-function: linear; }
  42% { transform: translate(-3px, -0.5px); animation-timing-function: linear; }
  44% { transform: translate(-3px, -0.5px); animation-timing-function: linear; }
  46% { transform: translate(-3px, -0.5px); animation-timing-function: linear; }
  48% { transform: translate(-3px, -0.5px); animation-timing-function: linear; }
  50% { transform: translate(-2.847px, -0.5px); animation-timing-function: linear; }
  52% { transform: translate(-2.657px, -0.495px); animation-timing-function: linear; }
  54% { transform: translate(-2.378px, -0.475px); animation-timing-function: linear; }
  56% { transform: translate(-2.039px, -0.436px); animation-timing-function: linear; }
  58% { transform: translate(-1.679px, -0.375px); animation-timing-function: linear; }
  60% { transform: translate(-1.343px, -0.306px); animation-timing-function: linear; }
  62% { transform: translate(-1.059px, -0.243px); animation-timing-function: linear; }
  64% { transform: translate(-0.829px, -0.191px); animation-timing-function: linear; }
  66% { transform: translate(-0.644px, -0.15px); animation-timing-function: linear; }
  68% { transform: translate(-0.495px, -0.117px); animation-timing-function: linear; }
  70% { transform: translate(-0.375px, -0.09px); animation-timing-function: linear; }
  72% { transform: translate(-0.278px, -0.069px); animation-timing-function: linear; }
  74% { transform: translate(-0.201px, -0.051px); animation-timing-function: linear; }
  76% { transform: translate(-0.139px, -0.037px); animation-timing-function: linear; }
  78% { transform: translate(-0.092px, -0.026px); animation-timing-function: linear; }
  80% { transform: translate(-0.056px, -0.017px); animation-timing-function: linear; }
  82% { transform: translate(-0.03px, -0.011px); animation-timing-function: linear; }
  84% { transform: translate(-0.014px, -0.006px); animation-timing-function: linear; }
  86% { transform: translate(-0.005px, -0.002px); animation-timing-function: linear; }
  88%, 100% { transform: none; opacity: 1; animation-timing-function: linear; }
}
@keyframes la-map-pl {
  0% { transform: none; stroke-width: 2px; opacity: 1; animation-timing-function: linear; }
  2% { transform: translate(0.008px, 0px) skewY(0deg) scaleX(1); stroke-width: 2px; animation-timing-function: linear; }
  4% { transform: translate(0.038px, -0.002px) skewY(-0.017deg) scaleX(1); stroke-width: 2px; animation-timing-function: linear; }
  6% { transform: translate(0.112px, -0.017px) skewY(-0.166deg) scaleX(1); stroke-width: 2.002px; animation-timing-function: linear; }
  8% { transform: translate(0.24px, -0.055px) skewY(-0.553deg) scaleX(0.997); stroke-width: 2.008px; animation-timing-function: linear; }
  10% { transform: translate(0.424px, -0.121px) skewY(-1.315deg) scaleX(0.988); stroke-width: 2.022px; animation-timing-function: linear; }
  12% { transform: translate(0.644px, -0.226px) skewY(-2.595deg) scaleX(0.969); stroke-width: 2.048px; animation-timing-function: linear; }
  14% { transform: translate(0.848px, -0.364px) skewY(-4.466deg) scaleX(0.937); stroke-width: 2.09px; animation-timing-function: linear; }
  16% { transform: translate(0.983px, -0.506px) skewY(-6.776deg) scaleX(0.892); stroke-width: 2.151px; animation-timing-function: linear; }
  18% { transform: translate(1.039px, -0.624px) skewY(-9.235deg) scaleX(0.838); stroke-width: 2.228px; animation-timing-function: linear; }
  20% { transform: translate(1.054px, -0.713px) skewY(-11.521deg) scaleX(0.79); stroke-width: 2.31px; animation-timing-function: linear; }
  22% { transform: translate(1.056px, -0.778px) skewY(-13.436deg) scaleX(0.751); stroke-width: 2.384px; animation-timing-function: linear; }
  24% { transform: translate(1.053px, -0.825px) skewY(-14.947deg) scaleX(0.723); stroke-width: 2.446px; animation-timing-function: linear; }
  26% { transform: translate(1.047px, -0.858px) skewY(-16.09deg) scaleX(0.702); stroke-width: 2.495px; animation-timing-function: linear; }
  28% { transform: translate(1.038px, -0.88px) skewY(-16.918deg) scaleX(0.688); stroke-width: 2.532px; animation-timing-function: linear; }
  30% { transform: translate(1.025px, -0.893px) skewY(-17.477deg) scaleX(0.678); stroke-width: 2.558px; animation-timing-function: linear; }
  32% { transform: translate(1.013px, -0.899px) skewY(-17.811deg) scaleX(0.671); stroke-width: 2.575px; animation-timing-function: linear; }
  34% { transform: translate(1.003px, -0.9px) skewY(-17.961deg) scaleX(0.668); stroke-width: 2.583px; animation-timing-function: linear; }
  36% { transform: translate(1px, -0.9px) skewY(-18.004deg) scaleX(0.667); stroke-width: 2.586px; animation-timing-function: linear; }
  38% { transform: translate(1px, -0.9px) skewY(-18.004deg) scaleX(0.667); stroke-width: 2.586px; animation-timing-function: linear; }
  40% { transform: translate(1px, -0.9px) skewY(-18.004deg) scaleX(0.667); stroke-width: 2.586px; animation-timing-function: linear; }
  42% { transform: translate(1px, -0.9px) skewY(-18.004deg) scaleX(0.667); stroke-width: 2.586px; animation-timing-function: linear; }
  44% { transform: translate(1px, -0.9px) skewY(-18.004deg) scaleX(0.667); stroke-width: 2.586px; animation-timing-function: linear; }
  46% { transform: translate(1px, -0.9px) skewY(-18.004deg) scaleX(0.667); stroke-width: 2.586px; animation-timing-function: linear; }
  48% { transform: translate(1px, -0.9px) skewY(-18.004deg) scaleX(0.667); stroke-width: 2.586px; animation-timing-function: linear; }
  50% { transform: translate(1.102px, -0.877px) skewY(-16.069deg) scaleX(0.709); stroke-width: 2.487px; animation-timing-function: linear; }
  52% { transform: translate(1.156px, -0.825px) skewY(-14.052deg) scaleX(0.75); stroke-width: 2.399px; animation-timing-function: linear; }
  54% { transform: translate(1.155px, -0.734px) skewY(-11.583deg) scaleX(0.796); stroke-width: 2.306px; animation-timing-function: linear; }
  56% { transform: translate(1.068px, -0.613px) skewY(-9.119deg) scaleX(0.838); stroke-width: 2.226px; animation-timing-function: linear; }
  58% { transform: translate(0.914px, -0.491px) skewY(-7.015deg) scaleX(0.873); stroke-width: 2.166px; animation-timing-function: linear; }
  60% { transform: translate(0.743px, -0.388px) skewY(-5.375deg) scaleX(0.9); stroke-width: 2.123px; animation-timing-function: linear; }
  62% { transform: translate(0.59px, -0.305px) skewY(-4.122deg) scaleX(0.922); stroke-width: 2.092px; animation-timing-function: linear; }
  64% { transform: translate(0.467px, -0.239px) skewY(-3.159deg) scaleX(0.94); stroke-width: 2.069px; animation-timing-function: linear; }
  66% { transform: translate(0.368px, -0.185px) skewY(-2.407deg) scaleX(0.954); stroke-width: 2.051px; animation-timing-function: linear; }
  68% { transform: translate(0.289px, -0.142px) skewY(-1.815deg) scaleX(0.966); stroke-width: 2.038px; animation-timing-function: linear; }
  70% { transform: translate(0.226px, -0.108px) skewY(-1.346deg) scaleX(0.975); stroke-width: 2.027px; animation-timing-function: linear; }
  72% { transform: translate(0.174px, -0.079px) skewY(-0.975deg) scaleX(0.983); stroke-width: 2.019px; animation-timing-function: linear; }
  74% { transform: translate(0.131px, -0.057px) skewY(-0.682deg) scaleX(0.988); stroke-width: 2.013px; animation-timing-function: linear; }
  76% { transform: translate(0.097px, -0.039px) skewY(-0.455deg) scaleX(0.993); stroke-width: 2.009px; animation-timing-function: linear; }
  78% { transform: translate(0.068px, -0.025px) skewY(-0.282deg) scaleX(0.996); stroke-width: 2.005px; animation-timing-function: linear; }
  80% { transform: translate(0.046px, -0.014px) skewY(-0.157deg) scaleX(0.998); stroke-width: 2.003px; animation-timing-function: linear; }
  82% { transform: translate(0.028px, -0.007px) skewY(-0.072deg) scaleX(1); stroke-width: 2.001px; animation-timing-function: linear; }
  84% { transform: translate(0.014px, -0.002px) skewY(-0.023deg) scaleX(1); stroke-width: 2px; animation-timing-function: linear; }
  86% { transform: translate(0.005px, 0px) skewY(-0.003deg) scaleX(1); stroke-width: 2px; animation-timing-function: linear; }
  88%, 100% { transform: none; stroke-width: 2px; opacity: 1; animation-timing-function: linear; }
}
@keyframes la-map-pm {
  0% { transform: none; stroke-width: 2px; opacity: 1; animation-timing-function: linear; }
  2% { transform: translate(0.008px, 0px) skewY(0deg) scaleX(1); stroke-width: 2px; animation-timing-function: linear; }
  4% { transform: translate(0.038px, -0.002px) skewY(0.033deg) scaleX(0.999); stroke-width: 2.001px; animation-timing-function: linear; }
  6% { transform: translate(0.112px, -0.017px) skewY(0.334deg) scaleX(0.994); stroke-width: 2.006px; animation-timing-function: linear; }
  8% { transform: translate(0.24px, -0.055px) skewY(1.062deg) scaleX(0.98); stroke-width: 2.02px; animation-timing-function: linear; }
  10% { transform: translate(0.424px, -0.121px) skewY(2.427deg) scaleX(0.955); stroke-width: 2.047px; animation-timing-function: linear; }
  12% { transform: translate(0.644px, -0.226px) skewY(4.708deg) scaleX(0.916); stroke-width: 2.097px; animation-timing-function: linear; }
  14% { transform: translate(0.848px, -0.364px) skewY(7.988deg) scaleX(0.865); stroke-width: 2.176px; animation-timing-function: linear; }
  16% { transform: translate(0.983px, -0.506px) skewY(11.717deg) scaleX(0.813); stroke-width: 2.277px; animation-timing-function: linear; }
  18% { transform: translate(1.039px, -0.624px) skewY(15.127deg) scaleX(0.769); stroke-width: 2.381px; animation-timing-function: linear; }
  20% { transform: translate(1.054px, -0.713px) skewY(17.896deg) scaleX(0.736); stroke-width: 2.474px; animation-timing-function: linear; }
  22% { transform: translate(1.056px, -0.778px) skewY(20.027deg) scaleX(0.712); stroke-width: 2.55px; animation-timing-function: linear; }
  24% { transform: translate(1.053px, -0.825px) skewY(21.614deg) scaleX(0.694); stroke-width: 2.61px; animation-timing-function: linear; }
  26% { transform: translate(1.047px, -0.858px) skewY(22.752deg) scaleX(0.682); stroke-width: 2.655px; animation-timing-function: linear; }
  28% { transform: translate(1.038px, -0.88px) skewY(23.523deg) scaleX(0.674); stroke-width: 2.686px; animation-timing-function: linear; }
  30% { transform: translate(1.025px, -0.893px) skewY(23.989deg) scaleX(0.669); stroke-width: 2.706px; animation-timing-function: linear; }
  32% { transform: translate(1.013px, -0.899px) skewY(24.203deg) scaleX(0.667); stroke-width: 2.714px; animation-timing-function: linear; }
  34% { transform: translate(1.003px, -0.9px) skewY(24.228deg) scaleX(0.667); stroke-width: 2.715px; animation-timing-function: linear; }
  36% { transform: translate(1px, -0.9px) skewY(24.228deg) scaleX(0.667); stroke-width: 2.715px; animation-timing-function: linear; }
  38% { transform: translate(1px, -0.9px) skewY(24.228deg) scaleX(0.667); stroke-width: 2.715px; animation-timing-function: linear; }
  40% { transform: translate(1px, -0.9px) skewY(24.228deg) scaleX(0.667); stroke-width: 2.715px; animation-timing-function: linear; }
  42% { transform: translate(1px, -0.9px) skewY(24.228deg) scaleX(0.667); stroke-width: 2.715px; animation-timing-function: linear; }
  44% { transform: translate(1px, -0.9px) skewY(24.228deg) scaleX(0.667); stroke-width: 2.715px; animation-timing-function: linear; }
  46% { transform: translate(1px, -0.9px) skewY(24.228deg) scaleX(0.667); stroke-width: 2.715px; animation-timing-function: linear; }
  48% { transform: translate(1px, -0.9px) skewY(24.228deg) scaleX(0.667); stroke-width: 2.715px; animation-timing-function: linear; }
  50% { transform: translate(1.102px, -0.877px) skewY(23.407deg) scaleX(0.675); stroke-width: 2.682px; animation-timing-function: linear; }
  52% { transform: translate(1.156px, -0.825px) skewY(21.619deg) scaleX(0.694); stroke-width: 2.611px; animation-timing-function: linear; }
  54% { transform: translate(1.155px, -0.734px) skewY(18.589deg) scaleX(0.728); stroke-width: 2.498px; animation-timing-function: linear; }
  56% { transform: translate(1.068px, -0.613px) skewY(14.808deg) scaleX(0.773); stroke-width: 2.371px; animation-timing-function: linear; }
  58% { transform: translate(0.914px, -0.491px) skewY(11.318deg) scaleX(0.818); stroke-width: 2.266px; animation-timing-function: linear; }
  60% { transform: translate(0.743px, -0.388px) skewY(8.589deg) scaleX(0.856); stroke-width: 2.191px; animation-timing-function: linear; }
  62% { transform: translate(0.59px, -0.305px) skewY(6.54deg) scaleX(0.887); stroke-width: 2.14px; animation-timing-function: linear; }
  64% { transform: translate(0.467px, -0.239px) skewY(4.99deg) scaleX(0.912); stroke-width: 2.103px; animation-timing-function: linear; }
  66% { transform: translate(0.368px, -0.185px) skewY(3.798deg) scaleX(0.931); stroke-width: 2.076px; animation-timing-function: linear; }
  68% { transform: translate(0.289px, -0.142px) skewY(2.869deg) scaleX(0.947); stroke-width: 2.056px; animation-timing-function: linear; }
  70% { transform: translate(0.226px, -0.108px) skewY(2.138deg) scaleX(0.96); stroke-width: 2.041px; animation-timing-function: linear; }
  72% { transform: translate(0.174px, -0.079px) skewY(1.561deg) scaleX(0.971); stroke-width: 2.03px; animation-timing-function: linear; }
  74% { transform: translate(0.131px, -0.057px) skewY(1.106deg) scaleX(0.979); stroke-width: 2.021px; animation-timing-function: linear; }
  76% { transform: translate(0.097px, -0.039px) skewY(0.751deg) scaleX(0.986); stroke-width: 2.014px; animation-timing-function: linear; }
  78% { transform: translate(0.068px, -0.025px) skewY(0.479deg) scaleX(0.991); stroke-width: 2.009px; animation-timing-function: linear; }
  80% { transform: translate(0.046px, -0.014px) skewY(0.277deg) scaleX(0.995); stroke-width: 2.005px; animation-timing-function: linear; }
  82% { transform: translate(0.028px, -0.007px) skewY(0.136deg) scaleX(0.997); stroke-width: 2.002px; animation-timing-function: linear; }
  84% { transform: translate(0.014px, -0.002px) skewY(0.047deg) scaleX(0.999); stroke-width: 2.001px; animation-timing-function: linear; }
  86% { transform: translate(0.005px, 0px) skewY(0.005deg) scaleX(1); stroke-width: 2px; animation-timing-function: linear; }
  88%, 100% { transform: none; stroke-width: 2px; opacity: 1; animation-timing-function: linear; }
}
@keyframes la-map-pr {
  0% { transform: none; stroke-width: 2px; opacity: 1; animation-timing-function: linear; }
  2% { transform: translate(0.008px, 0px) skewY(-0.039deg) scaleX(0.997); stroke-width: 2.001px; animation-timing-function: linear; }
  4% { transform: translate(0.035px, 0.002px) skewY(-0.193deg) scaleX(0.988); stroke-width: 2.007px; animation-timing-function: linear; }
  6% { transform: translate(0.074px, 0.017px) skewY(-0.629deg) scaleX(0.969); stroke-width: 2.02px; animation-timing-function: linear; }
  8% { transform: translate(0.119px, 0.055px) skewY(-1.511deg) scaleX(0.937); stroke-width: 2.045px; animation-timing-function: linear; }
  10% { transform: translate(0.154px, 0.121px) skewY(-3.038deg) scaleX(0.892); stroke-width: 2.09px; animation-timing-function: linear; }
  12% { transform: translate(0.141px, 0.226px) skewY(-5.327deg) scaleX(0.838); stroke-width: 2.158px; animation-timing-function: linear; }
  14% { transform: translate(0.039px, 0.364px) skewY(-8.168deg) scaleX(0.79); stroke-width: 2.244px; animation-timing-function: linear; }
  16% { transform: translate(-0.141px, 0.506px) skewY(-11.032deg) scaleX(0.751); stroke-width: 2.333px; animation-timing-function: linear; }
  18% { transform: translate(-0.347px, 0.624px) skewY(-13.476deg) scaleX(0.723); stroke-width: 2.413px; animation-timing-function: linear; }
  20% { transform: translate(-0.531px, 0.713px) skewY(-15.385deg) scaleX(0.702); stroke-width: 2.479px; animation-timing-function: linear; }
  22% { transform: translate(-0.674px, 0.778px) skewY(-16.814deg) scaleX(0.688); stroke-width: 2.53px; animation-timing-function: linear; }
  24% { transform: translate(-0.781px, 0.825px) skewY(-17.845deg) scaleX(0.678); stroke-width: 2.568px; animation-timing-function: linear; }
  26% { transform: translate(-0.86px, 0.858px) skewY(-18.55deg) scaleX(0.671); stroke-width: 2.593px; animation-timing-function: linear; }
  28% { transform: translate(-0.918px, 0.88px) skewY(-18.988deg) scaleX(0.668); stroke-width: 2.609px; animation-timing-function: linear; }
  30% { transform: translate(-0.96px, 0.893px) skewY(-19.205deg) scaleX(0.667); stroke-width: 2.616px; animation-timing-function: linear; }
  32% { transform: translate(-0.986px, 0.899px) skewY(-19.281deg) scaleX(0.667); stroke-width: 2.618px; animation-timing-function: linear; }
  34% { transform: translate(-0.997px, 0.9px) skewY(-19.29deg) scaleX(0.667); stroke-width: 2.618px; animation-timing-function: linear; }
  36% { transform: translate(-1px, 0.9px) skewY(-19.29deg) scaleX(0.667); stroke-width: 2.618px; animation-timing-function: linear; }
  38% { transform: translate(-1px, 0.9px) skewY(-19.29deg) scaleX(0.667); stroke-width: 2.618px; animation-timing-function: linear; }
  40% { transform: translate(-1px, 0.9px) skewY(-19.29deg) scaleX(0.667); stroke-width: 2.618px; animation-timing-function: linear; }
  42% { transform: translate(-1px, 0.9px) skewY(-19.29deg) scaleX(0.667); stroke-width: 2.618px; animation-timing-function: linear; }
  44% { transform: translate(-1px, 0.9px) skewY(-19.29deg) scaleX(0.667); stroke-width: 2.618px; animation-timing-function: linear; }
  46% { transform: translate(-1px, 0.9px) skewY(-19.29deg) scaleX(0.667); stroke-width: 2.618px; animation-timing-function: linear; }
  48% { transform: translate(-1px, 0.9px) skewY(-19.29deg) scaleX(0.667); stroke-width: 2.618px; animation-timing-function: linear; }
  50% { transform: translate(-0.847px, 0.877px) skewY(-18.994deg) scaleX(0.667); stroke-width: 2.611px; animation-timing-function: linear; }
  52% { transform: translate(-0.679px, 0.825px) skewY(-18.175deg) scaleX(0.67); stroke-width: 2.585px; animation-timing-function: linear; }
  54% { transform: translate(-0.477px, 0.734px) skewY(-16.447deg) scaleX(0.683); stroke-width: 2.527px; animation-timing-function: linear; }
  56% { transform: translate(-0.294px, 0.613px) skewY(-13.85deg) scaleX(0.709); stroke-width: 2.436px; animation-timing-function: linear; }
  58% { transform: translate(-0.177px, 0.491px) skewY(-10.905deg) scaleX(0.75); stroke-width: 2.332px; animation-timing-function: linear; }
  60% { transform: translate(-0.12px, 0.388px) skewY(-8.264deg) scaleX(0.796); stroke-width: 2.241px; animation-timing-function: linear; }
  62% { transform: translate(-0.088px, 0.305px) skewY(-6.217deg) scaleX(0.838); stroke-width: 2.174px; animation-timing-function: linear; }
  64% { transform: translate(-0.064px, 0.239px) skewY(-4.695deg) scaleX(0.873); stroke-width: 2.127px; animation-timing-function: linear; }
  66% { transform: translate(-0.044px, 0.185px) skewY(-3.556deg) scaleX(0.9); stroke-width: 2.094px; animation-timing-function: linear; }
  68% { transform: translate(-0.027px, 0.142px) skewY(-2.686deg) scaleX(0.922); stroke-width: 2.07px; animation-timing-function: linear; }
  70% { transform: translate(-0.013px, 0.108px) skewY(-2.011deg) scaleX(0.94); stroke-width: 2.051px; animation-timing-function: linear; }
  72% { transform: translate(-0.003px, 0.079px) skewY(-1.484deg) scaleX(0.954); stroke-width: 2.038px; animation-timing-function: linear; }
  74% { transform: translate(0.005px, 0.057px) skewY(-1.07deg) scaleX(0.966); stroke-width: 2.027px; animation-timing-function: linear; }
  76% { transform: translate(0.01px, 0.039px) skewY(-0.746deg) scaleX(0.975); stroke-width: 2.019px; animation-timing-function: linear; }
  78% { transform: translate(0.013px, 0.025px) skewY(-0.496deg) scaleX(0.983); stroke-width: 2.013px; animation-timing-function: linear; }
  80% { transform: translate(0.014px, 0.014px) skewY(-0.308deg) scaleX(0.988); stroke-width: 2.008px; animation-timing-function: linear; }
  82% { transform: translate(0.012px, 0.007px) skewY(-0.171deg) scaleX(0.993); stroke-width: 2.005px; animation-timing-function: linear; }
  84% { transform: translate(0.009px, 0.002px) skewY(-0.079deg) scaleX(0.996); stroke-width: 2.002px; animation-timing-function: linear; }
  86% { transform: translate(0.005px, 0px) skewY(-0.026deg) scaleX(0.998); stroke-width: 2.001px; animation-timing-function: linear; }
  88%, 100% { transform: none; stroke-width: 2px; opacity: 1; animation-timing-function: linear; }
}
@media (prefers-reduced-motion: reduce) { .la-map .la-map__sheet, .la-map .la-map__fx-fold, .la-map .la-map__crease1, .la-map .la-map__crease2, .la-map .la-map__fx-left, .la-map .la-map__fx-right, .la-map .la-map__fx-pl, .la-map .la-map__fx-pm, .la-map .la-map__fx-pr { animation: none !important; } }
`

export function MapIcon({ size = 24, animate, className, ...props }: MapIconProps) {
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
      className={`la-map${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-map__sheet" d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z" />
      <path className="la-map__crease2" d="M15 5.764v15" />
      <path className="la-map__crease1" d="M9 3.236v15" />
      <g className="la-map__fx-fold">
        <path className="la-map__fx-left" d="M3 19.381V6.618" />
        <path className="la-map__fx-pl" d="M9 3.236A2 2 0 0 0 8.106 3.447L3.553 5.724A1 1 0 0 0 3 6.618M9 18.236A2 2 0 0 0 8.106 18.447L4.447 20.277A1 1 0 0 1 3 19.381" />
        <path className="la-map__fx-pm" d="M9 3.236A2 2 0 0 1 9.894 3.447L14.106 5.553A2 2 0 0 0 15 5.764M9 18.236A2 2 0 0 1 9.894 18.447L14.106 20.553A2 2 0 0 0 15 20.764" />
        <path className="la-map__fx-pr" d="M15 5.764A2 2 0 0 0 15.894 5.553L19.553 3.723A1 1 0 0 1 21 4.619M15 20.764A2 2 0 0 0 15.894 20.553L20.447 18.277A1 1 0 0 0 21 17.383" />
        <path className="la-map__fx-right" d="M21 4.619V17.383" />
      </g>
    </svg>
  )
}

export default MapIcon
