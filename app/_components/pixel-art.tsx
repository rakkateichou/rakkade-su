const palette: Record<string, string> = {
  k: "#242424",
  w: "#ffffff",
  r: "#EC275F",
  p: "#F25477",
  l: "#FFA7A6",
  g: "#5E8C3A",
  s: "#7A7A7A",
};

/** Small pictures drawn one character per pixel. A dot is an empty pixel. */
export const art = {
  qore: `
...kkkkkk...
..kkkkkkkk..
.kkk....kkk.
.kk......kk.
.kk......kk.
.kk...rr.kk.
.kkk..rrrkk.
..kkkkkrrr..
...kkkkkrrr.
.........rr.`,
  party: `
kkkkkkkkkkkkk
kwwwwwwwwwwwk
kwwwwrwwwwwwk
kwwwwrrwwwwwk
kwwwwrrrwwwwk
kwwwwrrwwwwwk
kwwwwrwwwwwwk
kwwwwwwwwwwwk
kkkkkkkkkkkkk
.....kkk.....
...kkkkkkk...`,
  note: `
....kkkkkkkk.
....kkkkkkkk.
....kk....kk.
....kk....kk.
....kk....kk.
....kk....kk.
.kkkkk.kkkkk.
krrrkkkrrrkk.
krrrrkkrrrrk.
krrrkkkrrrkk.
.kkk...kkk...`,
  gamepad: `
..kkk...kkk..
.kwwwkkkwwwk.
kwwkwwwwwrwwk
kwkkkwwwrwrwk
kwwkwwwwwrwwk
kwwwwwwwwwwwk
kwwwkkkkkwwwk
kwwk.....kwwk
.kk.......kk.`,
  dashboard: `
kkkkkkk.kkkkk
kwwwwwk.krrrk
kwwwwwk.krrrk
kwwwwwk.kkkkk
kwwwwwk......
kkkkkkk.kkkkk
........kpppk
kkkkkkk.kpppk
klllllk.kpppk
kkkkkkk.kkkkk`,
  chat: `
.kkkkkkkkkkk.
kwwwrrwrrwwwk
kwwrrrrrrrwwk
kwwrrrrrrrwwk
kwwwrrrrrwwwk
kwwwwrrrwwwwk
kwwwwwrwwwwwk
.kkkwwkkkkkk.
...kwwk......
...kwk.......
...kk........`,
  calendar: `
..kk.....kk..
kkkkkkkkkkkkk
krrrrrrrrrrrk
kkkkkkkkkkkkk
kwwwwwwwwwwwk
kwkkwkkwkkwwk
kwwwwwwwwwwwk
kwkkwkkwrrwwk
kwwwwwwwwwwwk
kkkkkkkkkkkkk`,
  newspaper: `
kkkkkkkkkkk..
kwwwwwwwwwk..
kwkkkkkkkwkkk
kwwwwwwwwwkwk
kwrrrwkkkwkwk
kwrrrwwwwwkwk
kwrrrwkkkwkwk
kwwwwwwwwwkwk
kwkkkkkkkwkwk
kwwwwwwwwwkwk
kkkkkkkkkkkkk`,
  headphones: `
...kkkkkkk...
..kkkkkkkkk..
.kkk.....kkk.
.kk.......kk.
kkk.......kkk
krkk.....kkrk
krrk.....krrk
krrk.....krrk
krkk.....kkrk
kkk.......kkk`,
  cards: `
...kkkkkkk...
.kkkwwwwwkkk.
.klkwwwwwklk.
.klkrrwrrklk.
.klkrrrrrklk.
.klkwrrrwklk.
.klkwwrwwklk.
.klkwwwwwklk.
.kkkwwwwwkkk.
...kkkkkkk...`,
  pipeline: `
kkk..........
krk..........
kkkk.........
...kk........
kkk.kkkk.kkkk
kpkkkwwkkkrrk
kkk.kwwk.krrk
...kkkkk.kkkk
kkkk.........
klk..........
kkk..........`,
  sakura: `
....ppppp....
..ppplpppwp..
.plppppplppp.
.pppwppppplp.
..pplpppppp..
....pkkkp....
.....kk......
.....kkk.....
..ggggggggg..
...sssssss...
.....sss.....`,
  plane: `
......k......
.....kwk.....
.....kwk.....
.....kwk.....
...kkkwkkk...
.kkwwwwwwwkk.
kwwwkkwkkwwwk
kkkk.kwk.kkkk
.....kwk.....
....kkwkk....
...krrwrrk...
...kkkkkkk...`,
  factory: `
...ss...ss...
..ssss.ssss..
...ss...ss...
.............
..kkkk.kkkk..
..krrk.krrk..
..kwwk.kwwk..
..krrk.krrk..
.kkwwkkkwwkk.
.kwwwwwwwwwk.
.kwlwlwlwlwk.
.kwwwwwwwwwk.
.kkkkkkkkkkk.`,
  medal: `
rrr.....rrr
.rrr...rrr.
..rrr.rrr..
...rrrrr...
...kkkkk...
..klllllk..
.kllwwlllk.
.klllwlllk.
.klllwlllk.
.kllwwwllk.
..klllllk..
...kkkkk...`,
  heart: `
..kkk...kkk..
.krrrk.krrrk.
krrrrrkrrrrrk
krrrrwrrrrrrk
krrrrwrrrrrrk
kwwwwrwrwwwwk
.krrrrwwrrrk.
..krrrwrrrk..
...krrrrrk...
....krrrk....
.....krk.....
......k......`,
  mail: `
kkkkkkkkkkkkk
kkwwwwwwwwwkk
kwkwwwwwwwkwk
kwwkwwwwwkwwk
kwwwkwrwkwwwk
kwwwwkrkwwwwk
kwwwwwkwwwwwk
kwwwwwwwwwwwk
kkkkkkkkkkkkk`,
  telegram: `
...........kk
.........kkwk
.......kkwwwk
.....kkwwwkwk
...kkwwwwkwwk
.kkwwwwkkwwk.
kwwwwwkwwwwk.
.kkwwkpwwwwk.
...kkpkkwwk..
....kpk.kkk..
....kk.......`,
  linkedin: `
kkkkkkkkkkk
kkwwkkkkkkk
kkwwkkkkkkk
kkkkkkkkkkk
kkwwkwwwwkk
kkwwkwwkwwk
kkwwkwwkwwk
kkwwkwwkwwk
kkwwkwwkwwk
kkkkkkkkkkk`,
  github: `
.kk.......kk.
.kkkkkkkkkkk.
.kkkkkkkkkkk.
kkkwwwwwwwkkk
kkwwwwwwwwwkk
kkwwkwwwkwwkk
kkwwkwwwkwwkk
.kkwwwwwwwkk.
..kkkkkkkkk..
.k..kkkkk....
..kkkkkkk....
....kkkkk....`,
  window: `
lllllllllllll
lrlwlwlllllll
lllllllllllll
l...........l
l..w.....w..l
l.w..p.p..w.l
l..w.....w..l
l...........l
lllllllllllll`,
  chart: `
..........pp.
..........pp.
......ll..pp.
......ll..pp.
......ll..pp.
..ww..ll..pp.
..ww..ll..pp.
..ww..ll..pp.
.............
wwwwwwwwwwwww`,
  phone: `
wwwwwwwww
w.......w
w.......w
w.pp.pp.w
w.ppppp.w
w..ppp..w
w...p...w
w.......w
wwwwwwwww
wwww.wwww
wwwwwwwww`,
  pair: `
....kkkkkkkkk
....krrrrrrrk
kkkkkkkkkrrrk
kwwwwwwwkrrrk
kwwwkwwwkrrrk
kwwkkkwwkrrrk
kwkkkkkwkrrrk
kwkwkwkwkrrrk
kwwkkkwwkkkkk
kwwwwwwwk....
kkkkkkkkk....`,
  servers: `
kkkkkkkkkkkkk
kwwwwwwwwpwrk
kwwwwwwwwwwwk
kkkkkkkkkkkkk
kwwwwwwwwpwrk
kwwwwwwwwwwwk
kkkkkkkkkkkkk
......k......
......k......
kkk.kkkkk.kkk
krkkklllkkkrk
kkk.kkkkk.kkk`,
  spade: `
...k...
..kkk..
.kkkkk.
kkkkkkk
kkkkkkk
.k.k.k.
..kkk..`,
  heartSuit: `
.rr.rr.
rrrrrrr
rrrrrrr
rrrrrrr
.rrrrr.
..rrr..
...r...`,
  club: `
..kkk..
..kkk..
kkkkkkk
kkkkkkk
kk.k.kk
...k...
..kkk..`,
  diamond: `
...r...
..rrr..
.rrrrr.
rrrrrrr
.rrrrr.
..rrr..
...r...`,
};

export type ArtName = keyof typeof art;

/** Draws the picture as inline SVG, so there is no image to download. */
export default function PixelArt({
  name,
  className,
}: {
  name: ArtName;
  className: string;
}) {
  const rows = art[name].trim().split("\n");
  const width = Math.max(...rows.map((row) => row.length));
  const paths: Record<string, string> = {};

  rows.forEach((row, y) => {
    for (const run of row.matchAll(/([a-z])\1*/g)) {
      const length = run[0].length;
      paths[run[1]] =
        (paths[run[1]] ?? "") + `M${run.index} ${y}h${length}v1h-${length}z`;
    }
  });

  return (
    <svg
      viewBox={`0 0 ${width} ${rows.length}`}
      shapeRendering="crispEdges"
      className={`w-auto transition-transform duration-200 group-hover:-translate-y-1 ${className}`}
      aria-hidden="true"
    >
      {Object.entries(paths).map(([color, d]) => (
        <path key={color} d={d} fill={palette[color]} />
      ))}
    </svg>
  );
}
