export default async function QuadraPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const quadras: Record<
    string,
    {
      nome: string;
      variedade: string;
      fileiras: number;
    }
  > = {
    q01a: { nome: "Q.01-A", variedade: "Pinot Noir", fileiras: 33 },
    q01b: { nome: "Q.01-B", variedade: "Chardonnay", fileiras: 14 },
    q02: { nome: "Q.02", variedade: "Chardonnay", fileiras: 17 },
    q03: { nome: "Q.03", variedade: "Pinot Noir", fileiras: 68 },
    q04: { nome: "Q.04", variedade: "Chardonnay", fileiras: 68 },
    q05: { nome: "Q.05", variedade: "Pinot Noir", fileiras: 40 },
    q06: { nome: "Q.06", variedade: "Porta-enxerto", fileiras: 35 },
    q07: { nome: "Q.07", variedade: "Chardonnay", fileiras: 35 },
    q08: { nome: "Q.08", variedade: "Pinot Noir", fileiras: 55 },
    q09: { nome: "Q.09", variedade: "Chardonnay", fileiras: 43 },
    q10: { nome: "Q.10", variedade: "Riesling", fileiras: 34 },
    q11: { nome: "Q.11", variedade: "Chardonnay", fileiras: 19 },
    q12: { nome: "Q.12", variedade: "Riesling", fileiras: 36 },
    q13: { nome: "Q.13", variedade: "Marcelan", fileiras: 35 },
    q14: { nome: "Q.14", variedade: "Tannat", fileiras: 21 },
    q15: { nome: "Q.15", variedade: "Chardonnay", fileiras: 20 },
    q16: { nome: "Q.16", variedade: "Chardonnay", fileiras: 20 },
    q17: { nome: "Q.17", variedade: "Pinot Noir", fileiras: 20 },
    q18: { nome: "Q.18", variedade: "Pinot Noir", fileiras: 20 },
  };

  const quadra = quadras[id];

  if (!quadra) {
    return (
      <main className="p-10">
        <h1 className="text-2xl font-bold">
          Quadra não encontrada
        </h1>
      </main>
    );
  }

  const fileiras = Array.from(
    { length: quadra.fileiras },
    (_, i) => i + 1
  );

  return (
    <main className="min-h-screen bg-gray-100">
      <header className="bg-green-800 text-white p-6 shadow-lg">
        <h1 className="text-3xl font-bold">
          {quadra.nome}
        </h1>

        <p>Variedade: {quadra.variedade}</p>
        <p>Total de fileiras: {quadra.fileiras}</p>
      </header>

      <div className="p-6">
        <a
          href="/"
          className="bg-white text-green-800 px-4 py-2 rounded-lg shadow font-bold inline-block mb-4"
        >
          ← Voltar
        </a>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {fileiras.map((fileira) => (
            <a
              key={fileira}
              href={`/Quadra/${id}/fileira/${String(fileira).padStart(2, "0")}`}
              className="bg-green-700 text-white p-3 rounded-lg shadow text-center font-bold hover:bg-green-800"
            >
              F{String(fileira).padStart(2, "0")}
            </a>
          ))}
        </div>
      </div>
    </main>
  );
}