"use client";

// TELA DA RAISA — detalhe de uma empresa. O id vem da URL: /empresas/abc123
import { Suspense } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import Container from "@/components/Container";
import EmConstrucao from "@/components/EmConstrucao";

function DetalheEmpresa() {
  const { id } = useParams();
  return (
    <Container>
      <Link href="/empresas" className="text-sm text-suave hover:text-tinta">
        ← Voltar para empresas
      </Link>
      <div className="mt-6" />
      <PageHeader sobretitulo="Empresa" titulo="Detalhe da empresa" subtitulo={`ID: ${id}`} />
      <EmConstrucao
        responsavel="Raisa"
        tarefas={["Buscar a empresa com new Parse.Query('Empresa').get(id) dentro de um useQuery"]}
      />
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
