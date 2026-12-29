type Props = { active: boolean; onClick: () => void; children: React.ReactNode };

export default function Button({ active, onClick, children }: Props) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`rounded-md border px-4 py-2 text-sm font-medium capitalize ${
        active ? "border-teal-700 bg-teal-700 text-white" : "border-slate-300 bg-white"
      }`}
    >
      {children}
    </button>
  );
}
