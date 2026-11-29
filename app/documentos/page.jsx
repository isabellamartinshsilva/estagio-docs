"use client";

import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getParse } from "@/lib/parse";
import Container from "@/components/Container"; // ajuste o caminho se for diferente
import PageHeader from "@/components/PageHeader"; // ajuste o caminho se for diferente

// Opções dos campos de seleção e formulário vazio
const TIPOS = ["Termo de compromisso", "Plano de atividades", "Relatório parcial", "Relatório final"];
const STATUS = ["Pendente", "Entregue", "Aprovado"];
const VAZIO = { titulo: "", tipo: TIPOS[0], estagioId: "", dataEntrega: "", status: STATUS[0], observacao: "" };

export default function DocumentosPage() {
  const Parse = getParse();
  const queryClient = useQueryClient(); // usado para recarregar a lista
  const [form, setForm] = useState(VAZIO);
  const [editandoId, setEditandoId] = useState(null); // null = criando | id = editando

  // useQuery: busca os documentos e os estágios (para o campo "Estágio")
  const { data: documentos = [], isLoading } = useQuery({
    queryKey: ["documentos"],
    queryFn: () => new Parse.Query("Documento").include("estagio").descending("createdAt").find(),
  });
  const { data: estagios = [] } = useQuery({
    queryKey: ["estagios"],
    queryFn: () => new Parse.Query("Estagio").find(),
  });

  // useMutation: cria ou edita um documento
  const salvarMutation = useMutation({
    mutationFn: async () => {
      const Documento = Parse.Object.extend("Documento");
      const Estagio = Parse.Object.extend("Estagio");

      // Se tem editandoId, atualiza o documento existente; senão cria um novo
      const doc = editandoId ? Documento.createWithoutData(editandoId) : new Documento();
      doc.set("titulo", form.titulo);
      doc.set("tipo", form.tipo);
      doc.set("status", form.status);
      doc.set("observacao", form.observacao);
      doc.set("dataEntrega", new Date(form.dataEntrega + "T00:00:00"));
      doc.set("estagio", Estagio.createWithoutData(form.estagioId));
      return doc.save();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["documentos"] }); // recarrega a lista
      setForm(VAZIO);
      setEditandoId(null);
    },
    onError: (erro) => alert("Erro ao salvar: " + erro.message),
  });

  // useMutation: exclui um documento
  const excluirMutation = useMutation({
    mutationFn: (doc) => doc.destroy(),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["documentos"] }),
  });

  function mudarCampo(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function salvar(e) {
    e.preventDefault();
    salvarMutation.mutate();
  }

  // Preenche o formulário com os dados do documento escolhido
  function editar(doc) {
    setEditandoId(doc.id);
    setForm({
      titulo: doc.get("titulo"),
      tipo: doc.get("tipo"),
      estagioId: doc.get("estagio")?.id || "",
      dataEntrega: doc.get("dataEntrega").toISOString().slice(0, 10),
      status: doc.get("status"),
      observacao: doc.get("observacao") || "",
    });
  }

  function excluir(doc) {
    if (!confirm("Excluir este documento?")) return;
    excluirMutation.mutate(doc);
  }

  return (
    <Container>
      <PageHeader
        sobretitulo="Documentos"
        titulo="Documentos do estágio"
        subtitulo="Cadastre e acompanhe termos, planos e relatórios."
      />

      {/* Formulário de criar e editar */}
      <form onSubmit={salvar} className="card bg-documento text-documento-forte mb-8 grid gap-4 md:grid-cols-2">
        <div>
          <label className="label">Título</label>
          <input name="titulo" className="input" value={form.titulo} onChange={mudarCampo} required />
        </div>

        <div>
          <label className="label">Tipo</label>
          <select name="tipo" className="input" value={form.tipo} onChange={mudarCampo}>
            {TIPOS.map((t) => <option key={t}>{t}</option>)}
          </select>
        </div>

        <div>
          <label className="label">Estágio</label>
          <select name="estagioId" className="input" value={form.estagioId} onChange={mudarCampo} required>
            <option value="">Selecione...</option>
            {estagios.map((e) => (
              <option key={e.id} value={e.id}>{e.get("cargo")} - {e.get("empresa")}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="label">Data de entrega</label>
          <input name="dataEntrega" type="date" className="input" value={form.dataEntrega} onChange={mudarCampo} required />
        </div>

        <div>
          <label className="label">Status</label>
          <select name="status" className="input" value={form.status} onChange={mudarCampo}>
            {STATUS.map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>

        <div>
          <label className="label">Observação</label>
          <input name="observacao" className="input" value={form.observacao} onChange={mudarCampo} />
        </div>

        <div className="md:col-span-2 flex gap-3">
          <button type="submit" className="btn-primario" disabled={salvarMutation.isPending}>
            {editandoId ? "Salvar alterações" : "Adicionar documento"}
          </button>
          {editandoId && (
            <button type="button" className="btn-secundario" onClick={() => { setEditandoId(null); setForm(VAZIO); }}>
              Cancelar
            </button>
          )}
        </div>
      </form>

      {isLoading && <p>Carregando...</p>}
      {!isLoading && documentos.length === 0 && <p className="text-suave">Nenhum documento cadastrado ainda.</p>}

      {documentos.length > 0 && (
        <table className="tabela">
          <thead>
            <tr>
              <th>Título</th>
              <th>Tipo</th>
              <th>Estágio</th>
              <th>Entrega</th>
              <th>Status</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {documentos.map((doc) => (
              <tr key={doc.id}>
                <td>{doc.get("titulo")}</td>
                <td>{doc.get("tipo")}</td>
                <td>{doc.get("estagio")?.get("cargo")}</td>
                <td>{doc.get("dataEntrega")?.toLocaleDateString("pt-BR")}</td>
                <td><span className="badge">{doc.get("status")}</span></td>
                <td className="flex gap-2">
                  <button className="btn-secundario" onClick={() => editar(doc)}>Editar</button>
                  <button className="btn-perigo" onClick={() => excluir(doc)}>Excluir</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </Container>
  );
}
