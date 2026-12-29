type Props = { value: number; onChange: (v: number) => void };

export default function ThresholdFilter({ value, onChange }: Props) {
  return (
    <label className="flex items-center gap-2 text-sm">
      Minimum sales ($)
      <input
        type="number"
        min={0}
        step={1000}
        value={value || ""}
        placeholder="0"
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-32 rounded-md border border-slate-300 bg-white px-3 py-2"
      />
    </label>
  );
}
