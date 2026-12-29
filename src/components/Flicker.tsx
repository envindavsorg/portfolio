const SIZE = 4;
const STEP = 8;
const COLUMNS = 24;
const ROWS = 9;
const OPACITIES = [0.08, 0.2, 0.38];

/** Suite pseudo-aléatoire à graine fixe : le motif est le même à chaque build. */
const createRandom = (seed: number) => {
  let state = seed;
  return () => {
    state = (state * 16_807) % 2_147_483_647;
    return state / 2_147_483_647;
  };
};

const random = createRandom(1408);
const layers = OPACITIES.map(() => "");
for (let index = 0; index < COLUMNS * ROWS; index += 1) {
  const x = (index % COLUMNS) * STEP;
  const y = Math.floor(index / COLUMNS) * STEP;
  layers[Math.floor(random() * layers.length)] +=
    `M${x} ${y}h${SIZE}v${SIZE}h-${SIZE}z`;
}

/** La bande de carrés qui scintillent, au-dessus du nom. */
export const Flicker = () => (
  <svg
    aria-hidden="true"
    className="min-h-0 w-full flex-1 text-muted"
  >
    <defs>
      <pattern
        height={ROWS * STEP}
        id="flicker"
        patternUnits="userSpaceOnUse"
        width={COLUMNS * STEP}
      >
        {layers.map((d, index) => (
          <path
            className="flicker"
            d={d}
            fill="currentColor"
            key={OPACITIES[index]}
            style={{
              animationDelay: `${index * -0.9}s`,
              opacity: OPACITIES[index],
            }}
          />
        ))}
      </pattern>
    </defs>
    <rect fill="url(#flicker)" height="100%" width="100%" />
  </svg>
);
