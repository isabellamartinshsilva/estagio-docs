"use client";

// TELA DA RAISA — Empresas
// Exibe a entidade "Empresa" (nome, cnpj, cidade, area, contato) do Back4App em cards.
// Cada card leva para a página de detalhe: /empresas/[id]
import Link from "next/link";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getParse } from "@/lib/parse";
import Container from "@/components/Container";
import PageHeader from "@/components/PageHeader";

// ---------- Busca de dados (TanStack Query) ----------

async function buscarEmpresas() {
  const Parse = getParse();
  const query = new Parse.Query("Empresa");
  query.ascending("nome"); // ordem alfabética
  const resultados = await query.find();
  return resultados.map((empresa) => ({
    id: empresa.id,
    nome: empresa.get("nome") || "Sem nome",
    cidade: empresa.get("cidade") || "",
    area: empresa.get("area") || "",
    supervisor: empresa.get("supervisor") || "",
  }));
}

// ---------- Tela ----------

export default function EmpresasPage() {
  const { data: empresas = [], isLoading, isError, refetch } = useQuery({
    queryKey: ["empresas"],
    queryFn: buscarEmpresas,
  });

  // Campo de busca: filtra os cards pelo nome, cidade ou área
  const [busca, setBusca] = useState("");
  const filtradas = empresas.filter((e) =>
    `${e.nome} ${e.cidade} ${e.area}`.toLowerCase().includes(busca.trim().toLowerCase())
  );

  return (
    <Container>
      <PageHeader
        sobretitulo="Parceiros"
        titulo="Empresas"
        subtitulo="As empresas que recebem nossos estagiários."
        acao={
          !isLoading &&
          !isError && (
            <div className="rounded-3xl bg-empresa px-6 py-4 text-right">
              <p className="font-serif text-5xl leading-none">{empresas.length}</p>
              <p className="text-sm text-empresa-forte mt-1">
                {empresas.length === 1 ? "empresa parceira" : "empresas parceiras"}
              </p>
            </div>
          )
        }
      />

      {/* Busca */}
      <input
        className="input md:max-w-sm mb-10 surgir"
        placeholder="Buscar por nome, cidade ou área..."
        value={busca}
        onChange={(e) => setBusca(e.target.value)}
      />

      {/* Carregando */}
      {isLoading && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3].map((n) => (
            <div key={n} className="card h-48 animate-pulse !bg-empresa/40 !border-empresa" />
          ))}
        </div>
      )}

      {/* Erro */}
      {isError && (
        <div className="card !bg-empresa/40 !border-empresa text-empresa-forte text-sm flex items-center justify-between gap-4">
          <span>Não foi possível carregar as empresas. Verifique as chaves do Back4App.</span>
          <button onClick={() => refetch()} className="btn-secundario !py-2">Tentar de novo</button>
        </div>
      )}

      {/* Nenhuma empresa encontrada */}
      {!isLoading && !isError && filtradas.length === 0 && (
        <p className="text-suave">Nenhuma empresa encontrada.</p>
      )}

      {/* Cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtradas.map((empresa, i) => (
          <Link
            key={empresa.id}
            href={`/empresas/${empresa.id}`}
            style={{ animationDelay: `${i * 80}ms` }}
            className="surgir card group hover:-translate-y-1 hover:border-empresa-forte"
          >
            <div className="grid place-items-center w-12 h-12 rounded-full bg-empresa text-empresa-forte font-serif text-2xl">
              {empresa.nome[0].toUpperCase()}
            </div>
            <h2 className="font-serif text-3xl mt-6">{empresa.nome}</h2>
            <p className="text-suave mt-1">{empresa.area}</p>
            <p className="text-suave text-sm">{empresa.cidade}</p>
            {empresa.supervisor && (
              <p className="text-sm mt-4">
                <span className="text-suave">Supervisor:</span> {empresa.supervisor}
              </p>
            )}
            <p className="text-sm text-empresa-forte mt-6 opacity-0 group-hover:opacity-100 transition">
              Ver detalhes →
            </p>
          </Link>
        ))}
      </div>
    </Container>
  );
}
