// One character per block, seven rows from the top of a capital to the baseline.
const glyphs: Record<string, string> = {
  R: "####. #...# #...# ####. #.#.. #..#. #...#",
  V: "#...# #...# #...# #...# #...# .#.#. ..#..",
  a: "..... ..... .###. ....# .#### #...# .####",
  e: "..... ..... .###. #...# ##### #.... .####",
  l: "## .# .# .# .# .# .#",
  n: "..... ..... ####. #...# #...# #...# #...#",
  o: "..... ..... .###. #...# #...# #...# .###.",
  s: "..... ..... .#### #.... .###. ....# ####.",
  u: "..... ..... #...# #...# #...# #...# .####",
  v: "..... ..... #...# #...# #...# .#.#. ..#..",
};

const depth = 0.3;

/** A word built from blocks, with a thin pink underside. */
function Word({ word }: { word: string }) {
  const rows = Array.from({ length: 7 }, (_, y) =>
    [...word].map((letter) => glyphs[letter].split(" ")[y]).join("."),
  );
  const draw = (top: number, height: number) =>
    rows
      .flatMap((row, y) =>
        [...row.matchAll(/#+/g)].map(
          ({ index, 0: run }) =>
            `M${index} ${y + top}h${run.length}v${height}h-${run.length}z`,
        ),
      )
      .join("");

  return (
    <svg
      viewBox={`0 0 ${rows[0].length} ${7 + depth}`}
      className="block h-[1em] w-auto"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <path d={draw(1, depth)} fill="#ffa7a6" />
      <path d={draw(0, 1)} fill="#fff4ef" />
    </svg>
  );
}

export default function BlockName({
  words,
  className,
}: {
  words: Array<string>;
  className: string;
}) {
  return (
    <h1
      aria-label={words.join(" ")}
      className={`flex flex-col items-start gap-[0.16em] ${className}`}
    >
      {words.map((word) => (
        <Word key={word} word={word} />
      ))}
    </h1>
  );
}
