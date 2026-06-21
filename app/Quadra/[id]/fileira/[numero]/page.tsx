"use client";

import { useEffect, useState } from "react";

export default function FileiraPage({
  params,
}: {
  params: Promise<{
    id: string;
    numero: string;
  }>;
}) {
  const [id, setId] = useState("");
  const [numero, setNumero] = useState("");

  const [status, setStatus] = useState("normal");
  const [observacao, setObservacao] = useState("");

  useEffect(() => {
    params.then((p) => {
      setId(p.id);
      setNumero(p.numero);
    });
  }, [params]);

  const chave = `${id}-${numero}`;

  useEffect(() => {
    if (!id || !numero) return;

    const dadosStatus = localStorage.getItem("statusFileiras");

    if (dadosStatus) {
      const statusFileiras = JSON.parse(dadosStatus);

      if (statusFileiras[chave]) {
        setStatus(statusFileiras[chave]);
      }
    }

    const dadosObs = localStorage.getItem("observacoesFileiras");

    if (dadosObs) {
      const observacoes = JSON.parse(dadosObs);

      if (observacoes[chave]) {
        setObservacao(observacoes[chave]);
      }
    }
  }, [chave, id, numero]);

  function salvarStatus(novoStatus: string) {
    setStatus(novoStatus);

    const dados = localStorage.getItem("statusFileiras");

    let statusFileiras: Record<string, string> = {};

    if (dados) {
      statusFileiras = JSON.parse(dados);
    }

    statusFileiras[chave] = novoStatus;

    localStorage.setItem(
      "statusFileiras",
      JSON.stringify(statusFileiras)
    );
  }

  function salvarObservacao(texto: string) {
    setObservacao(texto);

    const dados = localStorage.getItem("observacoesFileiras");

    let observacoes: Record<string, string> = {};

    if (dados) {
      observacoes = JSON.parse(dados);
    }

    observacoes[chave] = texto;

    localStorage.setItem(
      "observacoesFileiras",
      JSON.stringify(observacoes)
    );
  }

  return (
    <main className="min-h-screen bg-gray-100">
      <header className="bg-green-800 text-white p-6 shadow-lg">
        <h1 className="text-3xl font-bold">
          Fileira {numero}
        </h1>

        <p>Quadra {id.toUpperCase()}</p>
      </header>

      <div className="p-6">
        <a
          href={id ? `/Quadra/${id}` : "/"}
          className="bg-white text-green-800 px-4 py-2 rounded-lg shadow font-bold inline-block mb-4"
        >
          ← Voltar para a Quadra
        </a>

        <div className="space-y-4">
          <div className="bg-green-700 text-white p-4 rounded-xl shadow">
            <h2 className="font-bold text-lg">
              Status
            </h2>

            <select
              value={status}
              onChange={(e) => salvarStatus(e.target.value)}
              className="mt-2 w-full bg-white text-black border rounded-lg p-2"
            >
              <option value="normal">
                🟢 Normal
              </option>

              <option value="observacao">
                🟡 Observação
              </option>

              <option value="acao">
                🔴 Ação Necessária
              </option>
            </select>
          </div>

          <div className="bg-green-700 text-white p-4 rounded-xl shadow">
            <h2 className="font-bold text-lg">
              Observações
            </h2>

            <textarea
              value={observacao}
              onChange={(e) =>
                salvarObservacao(e.target.value)
              }
              className="w-full border rounded-lg p-3 mt-2 text-black bg-white"
              rows={6}
              placeholder="Digite observações da fileira..."
            />
          </div>
        </div>
      </div>
    </main>
  );
}