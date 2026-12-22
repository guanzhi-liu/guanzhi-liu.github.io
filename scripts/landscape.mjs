// Render a family of contour lines as a static illustration. No canvas or animation at runtime.
import { writeFileSync } from 'node:fs';

const { exp, sin, cos } = Math;
const bell = (x, center, width) => exp(-(((x - center) / width) ** 2));
const output = [`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 362">
<defs>
  <linearGradient id="sun" x2="0" y2="1">
    <stop stop-color="#f17b48"/><stop offset="1" stop-color="#ffb379"/>
  </linearGradient>
  <pattern id="dots" width="11" height="11" patternUnits="userSpaceOnUse">
    <circle cx="3" cy="3" r=".85" fill="#5985ae" opacity=".38"/>
  </pattern>
  <radialGradient id="fade">
    <stop offset=".67" stop-color="white"/><stop offset="1" stop-color="black"/>
  </radialGradient>
  <mask id="sky"><ellipse cx="343" cy="172" rx="288" ry="161" fill="url(#fade)"/></mask>
  <linearGradient id="haze">
    <stop stop-color="white" stop-opacity="0"/><stop offset=".14" stop-color="white"/>
    <stop offset=".86" stop-color="white"/><stop offset="1" stop-color="white" stop-opacity="0"/>
  </linearGradient>
  <mask id="edge"><rect width="640" height="362" fill="url(#haze)"/></mask>
  <path id="swift" d="M0 3Q5 2 9 6Q11 1 19 0Q13 2 10 8H8Q5 4 0 3Z" fill="#244869"/>
</defs>
<rect width="640" height="362" fill="url(#dots)" mask="url(#sky)"/>
<circle cx="441" cy="99" r="49" fill="url(#sun)"/>
<g stroke="white" opacity=".52">
  <path d="M382 111h104m-121 4h66m-42 7h110m-49 6h59m-151 4h129"/>
</g>
<g fill="none" stroke="#7399bd" stroke-width=".75">
 <path d="M80 129h75m9 0h29m-87 7h65m-18-13h58M481 99h60m-32-6h60M240 77h49m-61 6h35"/>
</g>
<use href="#swift" transform="translate(281 98) rotate(-9) scale(.91)"/>
<use href="#swift" transform="translate(308 79) rotate(8) scale(.7)"/>
<use href="#swift" transform="translate(331 93) rotate(-6) scale(.5)"/>
<g mask="url(#edge)" stroke-linejoin="round" fill="white">`];

function ridge(tone, count, shape) {
  output.push(`<g stroke="${tone}" stroke-width="1.05">`);
  for (let i = 0; i <= count; i++) {
    const t = i / count;
    let d = '';
    for (let x = 0; x <= 640; x += 4) {
      const y = shape(x, t);
      d += (x ? ' ' : 'M') + x + ' ' + y.toFixed(1);
    }
    output.push(`<path d="${d}V365H0Z"/>`);
  }
  output.push('</g>');
}

ridge('#adc7e0', 40, (x, t) => {
  const u = x + 58 * t;
  return 211 + 96 * t - (1 - t) * (
    64 * bell(u, 204, 66) + 56 * bell(u, 376, 95) + 41 * bell(u, 524, 61)
    + 6 * sin(u / 21) + 6 * cos(u / 13) + sin(u / 5)
  );
});
ridge('#5a8cbd', 46, (x, t) => {
  const u = x - 44 * sin(t * 2.4);
  return 231 + 84 * t - (1 - t ** 1.4) * (
    43 * bell(u, 136, 72) + 12 * bell(u, 245, 42) + 104 * bell(u, 372, 61)
    + 63 * bell(u, 462, 76) + 42 * bell(u, 613, 66) + 4 * sin(u / 16)
    + 5 * cos(u / 33) + 2 * cos(u / 9)
  );
});
ridge('#194f89', 51, (x, t) => {
  const u = x - 57 * t + 27 * sin(x / 82 + t * 2.5);
  return 261 + 60 * t + 6 * sin(x / 91) - (1 - t ** 1.18) * (
    38 * bell(u, 96, 75) + 93 * bell(u, 238, 65)
    + 26 * bell(u, 304, 68) + 60 * bell(u, 533, 105)
    + 3 * cos(u / 12 + t * 3) + 8 * sin(u / 31)
  );
});
ridge('#133f73', 23, (x, t) => {
  const u = x + 79 * t;
  return 308 + 22 * t - (1 - t) * (16 * bell(u, 194, 111) + 67 * bell(u, 453, 107) + 6 * sin(u / 37))
   + 7 * sin(x / 94 + t * 2) + 1.8 * cos(x / 39 + t);
});
output.push('</g></svg>');
writeFileSync(new URL('../public/mountains.svg', import.meta.url), output.join('\n'));
