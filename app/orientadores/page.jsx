"use client";

// TELA DE ANDRÉ — Orientadores
// Exibe a entidade "Orientador" (nome, email, departamento) do Back4App.
import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getParse } from "@/lib/parse";
import Container from "@/components/Container";
import PageHeader from "@/components/PageHeader";

// ---------- Busca de dados (TanStack Query) ----------

async function buscarOrientadores() {
  const Parse = getParse();
  const query = new Parse.Query("Orientador");
  query.ascending("nome");
  const resultados = await query.find();
  return resultados.map((o) => ({
    id: o.id,
    nome: o.get("nome") || "Sem nome",
    email: o.get("email"),
    departamento: o.get("departamento") || "Sem departamento",
  }));
}

// ---------- Funções de apoio ----------

function iniciais(nome) {
  return nome
    .split(" ")
    .filter((p) => p.length > 2)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join("") || nome[0]?.toUpperCase();
}

// ---------- Tela ----------

export default function OrientadoresPage() {
  const { data: orientadores = [], isLoading, isError, refetch } = useQuery({
    queryKey: ["orientadores"],
    queryFn: buscarOrientadores,
  });

  const [busca, setBusca] = useState("");
  const [departamento, setDepartamento] = useState("Todos");

  const departamentos = useMemo(
    () => ["Todos", ...new Set(orientadores.map((o) => o.departamento))],
    [orientadores]
  );

  const filtrados = orientadores.filter((o) => {
    const texto = `${o.nome} ${o.email ?? ""}`.toLowerCase();
    const passaBusca = texto.includes(busca.trim().toLowerCase());
    const passaDepto = departamento === "Todos" || o.departamento === departamento;
    return passaBusca && passaDepto;
  });

  return (
    <Container>
      <PageHeader
        sobretitulo="Equipe acadêmica"
        titulo="Orientadores"
        subtitulo="Professores que acompanham os estágios."
        acao={
          !isLoading &&
          !isError && (
            <div className="rounded-3xl bg-orientador px-6 py-4 text-right">
              <p className="font-serif text-5xl leading-none">{orientadores.length}</p>
              <p className="text-sm text-orientador-forte mt-1">
                {orientadores.length === 1 ? "orientador" : "orientadores"} ·{" "}
                {departamentos.length - 1} depto.
              </p>
            </div>
          )
        }
      />

      {/* Filtros */}
      <div className="surgir flex flex-col md:flex-row gap-4 md:items-center justify-between mb-10">
        <input
          className="input md:max-w-sm"
          placeholder="Buscar por nome ou e-mail..."
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
        />
        <div className="flex flex-wrap gap-2">
          {departamentos.map((d) => (
            <button
              key={d}
              onClick={() => setDepartamento(d)}
              className={`badge cursor-pointer transition ${
                departamento === d
                  ? "bg-orientador-forte text-white"
                  : "bg-orientador text-orientador-forte hover:bg-orientador-forte/20"
              }`}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      {/* Carregando */}
      {isLoading && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3].map((n) => (
            <div key={n} className="card h-48 animate-pulse !bg-orientador/40 !border-orientador" />
          ))}
        </div>
      )}

      {/* Erro */}
      {isError && (
        <div className="card !bg-empresa/40 !border-empresa text-empresa-forte text-sm flex items-center justify-between gap-4">
          <span>Não foi possível carregar os orientadores. Verifique as chaves do Back4App.</span>
          <button onClick={() => refetch()} className="btn-secundario !py-2">Tentar de novo</button>
        </div>
      )}

      {/* Vazio */}
      {!isLoading && !isError && filtrados.length === 0 && (
        <div className="card border-dashed text-center py-14">
          <p className="font-serif text-3xl">Nenhum orientador encontrado</p>
          <p className="text-suave mt-2 text-sm">
            {orientadores.length === 0
              ? "Ainda não há orientadores cadastrados no Back4App."
              : "Tente outro nome ou departamento."}
          </p>
        </div>
      )}

      {/* Lista */}
      <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtrados.map((o, i) => (
          <li
            key={o.id}
            style={{ animationDelay: `${i * 70}ms` }}
            className="surgir card group hover:-translate-y-1 hover:border-orientador-forte/40 duration-300 flex flex-col"
          >
            <div className="flex items-center gap-4">
              <span className="grid place-items-center w-14 h-14 rounded-full bg-orientador text-orientador-forte font-serif text-2xl shrink-0">
                {iniciais(o.nome)}
              </span>
              <div className="min-w-0">
                <h2 className="text-lg font-medium leading-tight truncate">{o.nome}</h2>
                <span className="badge bg-orientador text-orientador-forte mt-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-current" />
                  {o.departamento}
                </span>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-linha flex items-center justify-between gap-3 text-sm">
              <span className="text-suave truncate">{o.email || "Sem e-mail"}</span>
              {o.email && (
                <a
                  href={`mailto:${o.email}`}
                  className="text-orientador-forte font-medium shrink-0 opacity-70 group-hover:opacity-100 transition"
                >
                  Contatar →
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>
    </Container>
  );
}
