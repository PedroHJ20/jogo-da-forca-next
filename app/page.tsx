"use client";

import { useState, useEffect } from "react";
import Forca from "./components/Forca";


const palavras = [
  "REACT", "NEXT", "JAVASCRIPT", "PYTHON", "COMPUTADOR", "INTERNET",
  "PROGRAMACAO", "GITHUB", "CODIGO", "ALGORITMO", "FRONTEND", "BACKEND",
  "NODE", "TAILWIND", "CSS", "HTML", "FUNCTION", "COMPONENTE", "STATE",
  "HOOK", "ARRAY", "OBJETO", "STRING", "NUMBER", "BOOLEAN", "VARIAVEL",
  "CONDICIONAL", "LOOP", "IMPORT", "EXPORT", "MODULE"
];

export default function Home() {
  const [palavra, setPalavra] = useState("");
  const [corretas, setCorretas] = useState<string[]>([]);
  const [erradas, setErradas] = useState<string[]>([]);
  const [tentativas, setTentativas] = useState(6);
  const [status, setStatus] = useState<"jogando" | "vitoria" | "derrota">("jogando");

  // Sortear nova palavra
  const novaPalavra = () => {
    const sorteada = palavras[Math.floor(Math.random() * palavras.length)];
    setPalavra(sorteada);
    setCorretas([]);
    setErradas([]);
    setTentativas(6);
    setStatus("jogando");
  };

  // Jogar letra
  const jogar = (letra: string) => {
    if (status !== "jogando") return;
    letra = letra.toUpperCase();

    if (palavra.includes(letra)) {
      if (!corretas.includes(letra)) {
        setCorretas([...corretas, letra]);
      }
    } else {
      if (!erradas.includes(letra)) {
        setErradas([...erradas, letra]);
        setTentativas(tentativas - 1);
      }
    }
  };

  // Verificar vitória ou derrota
  useEffect(() => {
    if (tentativas <= 0) {
      setStatus("derrota");
    } else if (palavra && palavra.split("").every((l) => corretas.includes(l))) {
      setStatus("vitoria");
    }
  }, [corretas, erradas, tentativas]);

  // Inicializa o jogo
  useEffect(() => {
    novaPalavra();
  }, []);

  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white p-6">
      <h1 className="text-4xl font-bold mb-6">Jogo da Forca</h1>

      {/* Boneco da Forca */}
      <Forca erros={erradas.length} />

      {/* Palavra com underlines */}
      <div className="text-3xl tracking-widest mb-6">
        {palavra.split("").map((l) =>
          corretas.includes(l) ? l : "_"
        ).join(" ")}
      </div>

      {/* Teclado virtual */}
      <div className="grid grid-cols-9 gap-2 mb-6">
        {"ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map((letra) => (
          <button
            key={letra}
            onClick={() => jogar(letra)}
            disabled={corretas.includes(letra) || erradas.includes(letra)}
            className={`px-2 py-1 rounded ${
              corretas.includes(letra)
                ? "bg-green-500"
                : erradas.includes(letra)
                ? "bg-red-500"
                : "bg-gray-700 hover:bg-gray-600"
            }`}
          >
            {letra}
          </button>
        ))}
      </div>

      {/* Tentativas restantes */}
      <p className="mb-4 text-lg">Tentativas restantes: {tentativas}</p>

      {/* Status */}
      {status === "vitoria" && <p className="text-green-400 text-2xl mb-2">🎉 Parabéns! Você venceu!</p>}
      {status === "derrota" && <p className="text-red-400 text-2xl mb-2">❌ Você perdeu! A palavra era: {palavra}</p>}

      {/* Botão reiniciar */}
      {(status !== "jogando") && (
        <button
          onClick={novaPalavra}
          className="mt-4 px-4 py-2 bg-blue-600 hover:bg-blue-500 rounded text-white"
        >
          Reiniciar
        </button>
      )}
    </main>
  );
}
