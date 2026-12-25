import Clip from "./clip";

type Screen = {
  name: string;
  width: number;
  height: number;
  caption: string;
  video?: boolean;
};

const columns: Record<number, string> = {
  2: "max-w-lg",
  3: "max-w-2xl sm:grid-cols-3",
  4: "sm:grid-cols-4",
};

/** Phone screenshots or recordings side by side, two to a row on a phone. */
export default function Screens({ screens }: { screens: Array<Screen> }) {
  return (
    <ul
      className={`grid grid-cols-2 gap-4 sm:gap-6 ${columns[screens.length]}`}
    >
      {screens.map(({ name, width, height, caption, video }) => (
        <li
          key={name}
          className="max-sm:last:odd:col-span-2 max-sm:last:odd:mx-auto max-sm:last:odd:w-1/2"
        >
          <div className="border-2 border-white/10">
            {video ? (
              <Clip
                name={name}
                width={width}
                height={height}
                caption={caption}
              />
            ) : (
              <img
                src={`/works/${name}.webp`}
                width={width}
                height={height}
                alt={caption}
                loading="lazy"
                className="h-auto w-full"
              />
            )}
          </div>
          <p className="mt-2 text-sm leading-snug text-white/75">{caption}</p>
        </li>
      ))}
    </ul>
  );
}
