"use client";

import { useEffect, useState } from "react";

type ItemRelatorio = {
  chave: string;
  status: string;
  observacao: string;
};

export default function RelatoriosPage() {
  const [itens, setItens] = useState<ItemRelatorio[]>([]);

  useEffect(() => {
    const statusDados = localStorage.getItem("statusFileiras");
    const observacaoDados = localStorage.getItem("observacoesFileiras");

    const statusFileiras = statusDados
      ? JSON.parse(statusDados)
      : {};

    const observacoes = observacaoDados
      ? JSON.parse(observacaoDados)
      : {};

    const lista: ItemRelatorio[] = [];

    Object.keys(statusFileiras).forEach((chave) => {
      if (statusFileiras[chave] !== "normal") {
        lista.push({
          chave,
          status: statusFileiras[chave],
          observacao: observacoes[chave] || "Sem observação",
        });
      }
    });

    setItens(lista);
  }, []);

  return (
    <main className="min-h-screen bg-gray-100">
      <header className="bg-green-800 text-white p-6 shadow-lg">
        <h1 className="text-3xl font-bold">
          Relatório de Pendências
        </h1>
      </header>

      <div className="p-6">
        <a
          href="/"
          className="bg-white text-black px-4 py-2 rounded-lg shadow font-bold inline-block mb-6"
        >
          ← Voltar ao Painel
        </a>

        {itens.length === 0 ? (
          <div className="bg-white p-6 rounded-xl shadow text-black">
            Nenhuma pendência cadastrada.
          </div>
        ) : (
          <div className="space-y-4">
            {itens.map((item) => (
              <div
                key={item.chave}
                className="bg-white p-4 rounded-xl shadow"
              >
                <h2 className="font-bold text-lg text-black">
                  {item.chave}
                </h2>

                <p
                  className={`font-bold ${
                    item.status === "acao"
                      ? "text-red-600"
                      : "text-yellow-600"
                  }`}
                >
                  {item.status === "acao"
                    ? "Ação Necessária"
                    : "Observação"}
                </p>

                <p className="mt-2 text-black">
                  {item.observacao}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}