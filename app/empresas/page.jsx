"use client";

// TELA DE RAISA — apague o <EmConstrucao /> quando começar a implementar.
import Container from "@/components/Container";
import PageHeader from "@/components/PageHeader";
import EmConstrucao from "@/components/EmConstrucao";

export default function EmpresasPage() {
  return (
    <Container>
      <PageHeader sobretitulo="Parceiros" titulo="Empresas" subtitulo="As empresas que recebem nossos estagiários." />
      <EmConstrucao
        responsavel="Raisa"
        tarefas={["Listar a classe Empresa em cards (useQuery)", "Campos: nome, cnpj, cidade, area, contato", "Cada card leva para /empresas/[id]", "Cor desta parte: bg-empresa / text-empresa-forte", "Cadastrar pelo menos 2 empresas no Back4App"]}
      />
    </Container>
  );
}
