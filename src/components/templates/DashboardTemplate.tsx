type Props = { title: string; children: React.ReactNode };

export default function DashboardTemplate({ title, children }: Props) {
  return (
    <main className="mx-auto max-w-5xl p-6">
      <h1 className="mb-6 text-3xl font-bold">{title}</h1>
      {children}
    </main>
  );
}
