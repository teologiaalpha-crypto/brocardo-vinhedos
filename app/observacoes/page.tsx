"use client";

import { useEffect, useState } from "react";

type Item = {
  chave: string;
  observacao: string;
};

export default function ObservacoesPage() {
  const [itens, setItens] = useState<Item[]>([]);

  useEffect(() => {
    carregarItens();
  }, []);

  function carregarItens() {
    const dadosStatus =
      localStorage.getItem("statusFileiras");

    const dadosObs =
      localStorage.getItem("observacoesFileiras");

    if (!dadosStatus) return;

    const statusFileiras = JSON.parse(dadosStatus);

    const observacoes = dadosObs
      ? JSON.parse(dadosObs)
      : {};

    const lista = Object.entries(statusFileiras)
      .filter(
        ([chave, status]) =>
          status === "observacao" &&
          chave &&
          !chave.includes("undefined")
      )
      .map(([chave]) => ({
        chave,
        observacao:
          observacoes[chave] ||
          "Sem observação cadastrada",
      }));

    setItens(lista);
  }

  function excluirItem(chave: string) {
    const dadosStatus =
      localStorage.getItem("statusFileiras");

    if (!dadosStatus) return;

    const statusFileiras = JSON.parse(dadosStatus);

    statusFileiras[chave] = "normal";

    localStorage.setItem(
      "statusFileiras",
      JSON.stringify(statusFileiras)
    );

    setItens(
      itens.filter(
        (item) => item.chave !== chave
      )
    );
  }

  return (
    <main className="min-h-screen bg-gray-100">
      <header className="bg-yellow-500 text-black p-6 shadow-lg">
        <h1 className="text-3xl font-bold">
          Fileiras em Observação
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
          <div className="bg-white rounded-xl p-6 shadow text-black">
            Nenhuma fileira em observação.
          </div>
        ) : (
          <div className="space-y-4">
            {itens.map((item) => {
              const partes = item.chave.split("-");

              const fileira =
                partes[partes.length - 1];

              const quadra =
                partes.slice(0, -1).join("-");

              return (
                <div
                  key={item.chave}
                  className="bg-white rounded-xl p-4 shadow border-l-4 border-yellow-500"
                >
                  <h2 className="font-bold text-xl text-black">
                    Quadra {quadra.toUpperCase()} -
                    Fileira {fileira}
                  </h2>

                  <p className="text-black mt-2">
                    {item.observacao}
                  </p>

                  <div className="flex gap-3 mt-4">
                    <a
                      href={`/Quadra/${quadra}/fileira/${fileira}`}
                      className="bg-green-700 text-white px-4 py-2 rounded-lg"
                    >
                      Abrir Fileira
                    </a>

                    <button
                      onClick={() =>
                        excluirItem(item.chave)
                      }
                      className="bg-red-600 text-white px-4 py-2 rounded-lg"
                    >
                      Excluir
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}