"use client";

import { useEffect, useState } from "react";

const quadras = [
  { id: "q01a", nome: "Q.01-A", variedade: "Pinot Noir", fileiras: 33 },
  { id: "q01b", nome: "Q.01-B", variedade: "Chardonnay", fileiras: 14 },
  { id: "q02", nome: "Q.02", variedade: "Chardonnay", fileiras: 17 },
  { id: "q03", nome: "Q.03", variedade: "Pinot Noir", fileiras: 68 },
  { id: "q04", nome: "Q.04", variedade: "Chardonnay", fileiras: 68 },
  { id: "q05", nome: "Q.05", variedade: "Pinot Noir", fileiras: 40 },
  { id: "q06", nome: "Q.06", variedade: "Porta-enxerto", fileiras: 35 },
  { id: "q07", nome: "Q.07", variedade: "Chardonnay", fileiras: 35 },
  { id: "q08", nome: "Q.08", variedade: "Pinot Noir", fileiras: 55 },
  { id: "q09", nome: "Q.09", variedade: "Chardonnay", fileiras: 43 },
  { id: "q10", nome: "Q.10", variedade: "Riesling", fileiras: 34 },
  { id: "q11", nome: "Q.11", variedade: "Chardonnay", fileiras: 19 },
  { id: "q12", nome: "Q.12", variedade: "Riesling", fileiras: 36 },
  { id: "q13", nome: "Q.13", variedade: "Marcelan", fileiras: 35 },
  { id: "q14", nome: "Q.14", variedade: "Tannat", fileiras: 21 },
  { id: "q15", nome: "Q.15", variedade: "Chardonnay", fileiras: 20 },
  { id: "q16", nome: "Q.16", variedade: "Chardonnay", fileiras: 20 },
  { id: "q17", nome: "Q.17", variedade: "Pinot Noir", fileiras: 20 },
  { id: "q18", nome: "Q.18", variedade: "Pinot Noir", fileiras: 20 },
];

export default function Home() {
  const [observacao, setObservacao] = useState(0);
  const [acao, setAcao] = useState(0);

  useEffect(() => {
    const dados = localStorage.getItem("statusFileiras");

    if (dados) {
      const statusFileiras = JSON.parse(dados);

      let totalObservacao = 0;
      let totalAcao = 0;

      Object.values(statusFileiras).forEach((status: any) => {
        if (status === "observacao") {
          totalObservacao++;
        }

        if (status === "acao") {
          totalAcao++;
        }
      });

      setObservacao(totalObservacao);
      setAcao(totalAcao);
    }
  }, []);

  return (
    <main className="min-h-screen bg-gray-50">
      <header className="bg-green-800 text-white p-6 shadow-lg">
        <h1 className="text-3xl font-bold">
          Brocardo Vinhedos e Vinhos
        </h1>

        <p className="text-green-100 mt-2">
          Sistema de Gestão do Vinhedo
        </p>
      </header>

      <div className="p-6">

        <div className="flex flex-wrap gap-4 mb-6">
          <button
            onClick={() => {
              localStorage.clear();
              window.location.reload();
            }}
            className="bg-red-600 text-white px-4 py-2 rounded-lg shadow"
          >
            🗑 Limpar Dados
          </button>

          <a
            href="/relatorios"
            className="bg-green-800 text-white px-4 py-2 rounded-lg shadow"
          >
            📋 Relatórios
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">

          <div className="bg-white border rounded-xl p-5 shadow">
            <h2 className="text-black">Quadras</h2>
            <p className="text-3xl font-bold text-green-800">
              18
            </p>
          </div>

          <div className="bg-white border rounded-xl p-5 shadow">
            <h2 className="text-black">Fileiras</h2>
            <p className="text-3xl font-bold text-green-800">
              633
            </p>
          </div>

          <a
            href="/observacoes"
            className="bg-white border rounded-xl p-5 shadow hover:shadow-lg transition block"
          >
            <h2 className="text-black">
              Em Observação
            </h2>

            <p className="text-3xl font-bold text-yellow-500">
              {observacao}
            </p>
          </a>

          <a
            href="/acoes"
            className="bg-white border rounded-xl p-5 shadow hover:shadow-lg transition block"
          >
            <h2 className="text-black">
              Ação Necessária
            </h2>

            <p className="text-3xl font-bold text-red-600">
              {acao}
            </p>
          </a>
        </div>

        <h2 className="text-2xl font-bold mb-4 text-green-800">
          Quadras
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {quadras.map((quadra) => (
            <a
              key={quadra.id}
              href={`/Quadra/${quadra.id}`}
              className="bg-white border rounded-xl p-5 shadow hover:shadow-lg transition block"
            >
              <h3 className="font-bold text-lg text-green-800">
                {quadra.nome}
              </h3>

              <p className="text-black">
                {quadra.variedade}
              </p>

              <p className="text-black mt-1">
                {quadra.fileiras} fileiras
              </p>
            </a>
          ))}
        </div>
      </div>
    </main>
  );
}