"use client";

// TELA DE RAISA — Detalhe da empresa
// O id vem da URL (/empresas/abc123). Com ele buscamos UMA empresa no Back4App
// e também os estágios que acontecem nela (classe Estagio, campo "empresa").
import { Suspense } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { getParse } from "@/lib/parse";
import Container from "@/components/Container";
import PageHeader from "@/components/PageHeader";

// ---------- Busca de dados (TanStack Query) ----------

async function buscarEmpresa(id) {
  const Parse = getParse();
  const empresa = await new Parse.Query("Empresa").get(id); // busca só a empresa com esse id
  return {
    id: empresa.id,
    nome: empresa.get("nome") || "Sem nome",
    cnpj: empresa.get("cnpj") || "—",
    cidade: empresa.get("cidade") || "—",
    area: empresa.get("area") || "—",
    contato: empresa.get("contato") || "—",
    supervisor: empresa.get("supervisor") || "",
    emailSupervisor: empresa.get("emailSupervisor") || "",
  };
}

async function buscarEstagiosDaEmpresa(nomeDaEmpresa) {
  const Parse = getParse();
  const query = new Parse.Query("Estagio");
  query.equalTo("empresa", nomeDaEmpresa); // só os estágios desta empresa
  try {
    const resultados = await query.find();
    return resultados.map((e) => ({
      id: e.id,
      aluno: e.get("aluno"),
      cargo: e.get("cargo"),
      status: e.get("status") || "Em andamento",
    }));
  } catch {
    return []; // se a classe Estagio ainda não existir
  }
}

// ---------- Tela ----------

function DetalheEmpresa() {
  const { id } = useParams();

  const { data: empresa, isLoading, isError } = useQuery({
    queryKey: ["empresa", id],
    queryFn: () => buscarEmpresa(id),
  });

  // Só busca os estágios depois que a empresa chegou (enabled)
  const { data: estagios = [] } = useQuery({
    queryKey: ["estagios-da-empresa", empresa?.nome],
    queryFn: () => buscarEstagiosDaEmpresa(empresa.nome),
    enabled: !!empresa,
  });

  return (
    <Container>
      <Link href="/empresas" className="text-sm text-suave hover:text-tinta">
        ← Voltar para empresas
      </Link>
      <div className="mt-6" />

      {isLoading && <p className="text-suave">Carregando empresa...</p>}

      {isError && (
        <div className="card !bg-empresa/40 !border-empresa text-empresa-forte text-sm">
          Empresa não encontrada.
        </div>
      )}

      {empresa && (
        <>
          <PageHeader sobretitulo="Empresa" titulo={empresa.nome} subtitulo={empresa.area} />

          {/* Informações */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
            <div className="surgir rounded-3xl bg-empresa p-6">
              <p className="label !text-empresa-forte">Área</p>
              <p className="font-serif text-2xl">{empresa.area}</p>
            </div>
            <div className="surgir card">
              <p className="label">CNPJ</p>
              <p className="font-serif text-2xl">{empresa.cnpj}</p>
            </div>
            <div className="surgir card">
              <p className="label">Cidade</p>
              <p className="font-serif text-2xl">{empresa.cidade}</p>
            </div>
            <div className="surgir card">
              <p className="label">Contato</p>
              <p className="font-serif text-2xl break-all">{empresa.contato}</p>
            </div>
          </div>

          {/* Supervisor de estágio: a pessoa da empresa que assina os documentos */}
          <div className="surgir card mb-16 flex flex-col sm:flex-row sm:items-center gap-6">
            <div className="grid place-items-center w-14 h-14 shrink-0 rounded-full bg-empresa text-empresa-forte font-serif text-2xl">
              {empresa.supervisor ? empresa.supervisor[0].toUpperCase() : "?"}
            </div>
            <div className="flex-1">
              <p className="label">Supervisor de estágio</p>
              {empresa.supervisor ? (
                <>
                  <p className="font-serif text-3xl">{empresa.supervisor}</p>
                  <p className="text-suave break-all">{empresa.emailSupervisor}</p>
                </>
              ) : (
                <p className="text-suave">Nenhum supervisor cadastrado.</p>
              )}
            </div>
            <p className="text-sm text-suave sm:max-w-xs">
              É quem assina o Termo de Compromisso e os relatórios do estagiário.
            </p>
          </div>

          {/* Estágios nesta empresa */}
          <h2 className="font-serif text-4xl mb-4">
            Estagiários <span className="italic text-suave">aqui</span>
          </h2>
          {estagios.length === 0 ? (
            <p className="text-suave">Nenhum estágio cadastrado nesta empresa ainda.</p>
          ) : (
            <ul className="divide-y divide-linha border-y border-linha">
              {estagios.map((e) => (
                <li key={e.id} className="py-5 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-medium">{e.aluno}</p>
                    <p className="text-sm text-suave">{e.cargo}</p>
                  </div>
                  <span className="badge bg-estagio text-estagio-forte">{e.status}</span>
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </Container>
  );
}

export default function EmpresaDetalhePage() {
  return (
    <Suspense fallback={<p className="text-suave p-6">Carregando...</p>}>
      <DetalheEmpresa />
    </Suspense>
  );
}
