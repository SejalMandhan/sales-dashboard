import Button from "@/components/atoms/Button";

type Props<T> = { label: string; options: readonly T[]; value: T; onChange: (v: T) => void };

export default function ButtonGroup<T extends string | number>({ label, options, value, onChange }: Props<T>) {
  return (
    <div role="group" aria-label={label} className="flex gap-2">
      {options.map((o) => (
        <Button key={o} active={o === value} onClick={() => onChange(o)}>
          {o}
        </Button>
      ))}
    </div>
  );
}
