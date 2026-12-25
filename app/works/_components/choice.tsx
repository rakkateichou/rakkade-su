/** A row of buttons where one is always on. */
export default function Choice({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: Array<string>;
  value: number;
  onChange: (value: number) => void;
}) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-1">
      {options.map((option, i) => (
        <button
          key={option}
          type="button"
          aria-pressed={i === value}
          onClick={() => onChange(i)}
          className={`cursor-pointer px-3 py-1.5 text-sm transition-colors ${i === value ? "bg-sakura-2 text-ink" : "bg-white/10 hover:bg-white/20"}`}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
