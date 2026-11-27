"use client";

// TELA DE JOÃO PEDRO — apague o <EmConstrucao /> quando começar a implementar.
import Container from "@/components/Container";
import PageHeader from "@/components/PageHeader";
import EmConstrucao from "@/components/EmConstrucao";

export default function EstagiosPage() {
  return (
    <Container>
      <PageHeader sobretitulo="Gestão" titulo="Estágios" subtitulo="Cadastre e acompanhe cada estágio do início ao fim." />
      <EmConstrucao
        responsavel="João Pedro"
        tarefas={["CRUD completo da classe Estagio no Back4App", "Campos: aluno, empresa, cargo, dataInicio, dataFim, cargaHoraria, status", "useQuery para listar, useMutation para criar/editar/excluir", "Cor desta parte: bg-estagio / text-estagio-forte", "Cadastrar pelo menos 2 estágios no Back4App"]}
      />
    </Container>
  );
}
