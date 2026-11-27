"use client";

// TELA DE ANDRÉ — apague o <EmConstrucao /> quando começar a implementar.
import Container from "@/components/Container";
import PageHeader from "@/components/PageHeader";
import EmConstrucao from "@/components/EmConstrucao";

export default function OrientadoresPage() {
  return (
    <Container>
      <PageHeader sobretitulo="Equipe acadêmica" titulo="Orientadores" subtitulo="Professores que acompanham os estágios." />
      <EmConstrucao
        responsavel="André"
        tarefas={["Listar a classe Orientador (useQuery)", "Campos: nome, email, departamento", "Cor desta parte: bg-orientador / text-orientador-forte", "Cadastrar pelo menos 2 orientadores no Back4App"]}
      />
    </Container>
  );
}
