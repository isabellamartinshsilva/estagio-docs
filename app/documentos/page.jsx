"use client";

// TELA DE LUCCA — apague o <EmConstrucao /> quando começar a implementar.
import Container from "@/components/Container";
import PageHeader from "@/components/PageHeader";
import EmConstrucao from "@/components/EmConstrucao";

export default function DocumentosPage() {
  return (
    <Container>
      <PageHeader sobretitulo="Gestão" titulo="Documentos" subtitulo="Termos, planos de atividades e relatórios." />
      <EmConstrucao
        responsavel="Lucca"
        tarefas={["CRUD completo da classe Documento no Back4App", "Campos: titulo, tipo, estagio, dataEntrega, status, observacao", "useQuery para listar, useMutation para criar/editar/excluir", "Cor desta parte: bg-documento / text-documento-forte", "Cadastrar pelo menos 2 documentos no Back4App"]}
      />
    </Container>
  );
}
