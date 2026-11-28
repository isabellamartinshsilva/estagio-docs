"use client";

// TELA DE JOÃO PEDRO — CRUD de Estágios
// Entidade: Estagio | Campos: aluno, empresa, cargo, dataInicio, dataFim, cargaHoraria, status
// Usa TanStack Query (useQuery + useMutation) para listar, criar, editar e excluir.

import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getParse } from "@/lib/parse";
import Container from "@/components/Container";
import PageHeader from "@/components/PageHeader";

// ─── Constantes ────────────────────────────────────────────────────────────────

const STATUS_OPCOES = ["Em andamento", "Concluído", "Pendente", "Cancelado"];

const STATUS_ESTILO = {
  "Em andamento": "bg-estagio text-estagio-forte",
  "Concluído":    "bg-documento text-documento-forte",
  "Pendente":     "bg-aviso text-aviso-forte",
  "Cancelado":    "bg-linha text-suave",
};

const FORM_VAZIO = {
  aluno: "",
  empresa: "",
  cargo: "",
  dataInicio: "",
  dataFim: "",
  cargaHoraria: "",
  status: "Em andamento",
};

// ─── Funções de apoio ──────────────────────────────────────────────────────────

function formatarData(valor) {
  if (!valor) return "—";
  const partes = String(valor).split("-");
  if (partes.length !== 3) return valor;
  const [ano, mes, dia] = partes;
  return `${dia}/${mes}/${ano}`;
}

// ─── Funções de acesso ao Back4App ─────────────────────────────────────────────

async function listarEstagios() {
  const Parse = getParse();
  const query = new Parse.Query("Estagio");
  query.descending("createdAt");
  const resultados = await query.find();
  return resultados.map((e) => ({
    id:           e.id,
    aluno:        e.get("aluno") || "",
    empresa:      e.get("empresa") || "",
    cargo:        e.get("cargo") || "",
    dataInicio:   e.get("dataInicio") || "",
    dataFim:      e.get("dataFim") || "",
    cargaHoraria: e.get("cargaHoraria") ?? "",
    status:       e.get("status") || "Em andamento",
  }));
}

async function salvarEstagio(dados) {
  const Parse = getParse();
  const Estagio = Parse.Object.extend("Estagio");
  const obj = dados.id
    ? Parse.Object.createWithoutData("Estagio", dados.id)
    : new Estagio();

  obj.set("aluno",        dados.aluno.trim());
  obj.set("empresa",      dados.empresa.trim());
  obj.set("cargo",        dados.cargo.trim());
  obj.set("dataInicio",   dados.dataInicio);
  obj.set("dataFim",      dados.dataFim);
  obj.set("cargaHoraria", Number(dados.cargaHoraria));
  obj.set("status",       dados.status);

  await obj.save();
}

async function excluirEstagio(id) {
  const Parse = getParse();
  const obj = Parse.Object.createWithoutData("Estagio", id);
  await obj.destroy();
}

// ─── Componente: Badge de status ───────────────────────────────────────────────

function BadgeStatus({ status }) {
  const estilo = STATUS_ESTILO[status] || "bg-linha text-suave";
  return (
    <span className={`badge ${estilo}`}>
      <span className="w-1.5 h-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}

// ─── Componente: Modal de formulário ───────────────────────────────────────────

function ModalEstagio({ inicial, aoSalvar, aoFechar, salvando, erro }) {
  const [form, setForm] = useState(inicial || FORM_VAZIO);
  const [erroLocal, setErroLocal] = useState("");

  function atualizar(campo, valor) {
    setErroLocal("");
    setForm((prev) => ({ ...prev, [campo]: valor }));
  }

  function enviar(e) {
    e.preventDefault();
    if (form.dataInicio && form.dataFim && form.dataFim < form.dataInicio) {
      setErroLocal("A data de término não pode ser anterior à data de início.");
      return;
    }
    aoSalvar(form);
  }

  const mensagemErro = erroLocal || erro;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-tinta/40 backdrop-blur-sm">
      <div className="bg-papel rounded-3xl border border-linha w-full max-w-lg shadow-2xl">
        {/* Cabeçalho do modal */}
        <div className="flex items-center justify-between px-8 pt-8 pb-6 border-b border-linha">
          <div>
            <p className="sobretitulo mb-1">Gestão</p>
            <h2 className="font-serif text-3xl">
              {form.id ? "Editar estágio" : "Novo estágio"}
            </h2>
          </div>
          <button
            type="button"
            onClick={aoFechar}
            className="w-9 h-9 grid place-items-center rounded-full hover:bg-linha transition text-suave text-xl cursor-pointer"
            aria-label="Fechar"
          >
            ×
          </button>
        </div>

        {/* Formulário */}
        <form onSubmit={enviar} className="px-8 py-6 space-y-5">
          {mensagemErro && (
            <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
              {mensagemErro}
            </div>
          )}

          <div className="grid sm:grid-cols-2 gap-4">
            {/* Aluno */}
            <div className="sm:col-span-2">
              <label className="label">Nome do aluno *</label>
              <input
                className="input"
                placeholder="Ex.: Ana Beatriz Silva"
                value={form.aluno}
                onChange={(e) => atualizar("aluno", e.target.value)}
                required
              />
            </div>

            {/* Empresa */}
            <div>
              <label className="label">Empresa *</label>
              <input
                className="input"
                placeholder="Ex.: Tech Solutions Ltda"
                value={form.empresa}
                onChange={(e) => atualizar("empresa", e.target.value)}
                required
              />
            </div>

            {/* Cargo */}
            <div>
              <label className="label">Cargo / Função *</label>
              <input
                className="input"
                placeholder="Ex.: Desenvolvedor Front-End"
                value={form.cargo}
                onChange={(e) => atualizar("cargo", e.target.value)}
                required
              />
            </div>

            {/* Data início */}
            <div>
              <label className="label">Data de início *</label>
              <input
                type="date"
                className="input"
                value={form.dataInicio}
                onChange={(e) => atualizar("dataInicio", e.target.value)}
                required
              />
            </div>

            {/* Data fim */}
            <div>
              <label className="label">Data de término *</label>
              <input
                type="date"
                className="input"
                value={form.dataFim}
                onChange={(e) => atualizar("dataFim", e.target.value)}
                required
              />
            </div>

            {/* Carga horária */}
            <div>
              <label className="label">Carga horária (h) *</label>
              <input
                type="number"
                min="1"
                className="input"
                placeholder="Ex.: 440"
                value={form.cargaHoraria}
                onChange={(e) => atualizar("cargaHoraria", e.target.value)}
                required
              />
            </div>

            {/* Status */}
            <div>
              <label className="label">Status</label>
              <select
                className="input"
                value={form.status}
                onChange={(e) => atualizar("status", e.target.value)}
              >
                {STATUS_OPCOES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Rodapé */}
          <div className="flex justify-end gap-3 pt-2">
            <button type="button" onClick={aoFechar} className="btn-secundario">
              Cancelar
            </button>
            <button type="submit" className="btn-primario" disabled={salvando}>
              {salvando ? "Salvando…" : form.id ? "Salvar alterações" : "Cadastrar estágio"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ─── Componente: Confirmação de exclusão ───────────────────────────────────────

function ConfirmarExclusao({ estagio, aoConfirmar, aoFechar, excluindo, erro }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-tinta/40 backdrop-blur-sm">
      <div className="bg-papel rounded-3xl border border-linha w-full max-w-sm shadow-2xl p-8 text-center">
        <div className="w-14 h-14 rounded-full bg-empresa/40 grid place-items-center mx-auto mb-5 text-2xl">
          ⚠️
        </div>
        <h2 className="font-serif text-2xl mb-2">Excluir estágio?</h2>
        <p className="text-suave mb-6">
          O estágio de <strong>{estagio.aluno}</strong> na empresa{" "}
          <strong>{estagio.empresa}</strong> será excluído permanentemente.
        </p>

        {erro && (
          <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700 mb-5 text-left">
            {erro}
          </div>
        )}

        <div className="flex justify-center gap-3">
          <button type="button" onClick={aoFechar} className="btn-secundario">
            Cancelar
          </button>
          <button
            type="button"
            onClick={aoConfirmar}
            className="btn-perigo !bg-red-600 !text-white !border-transparent hover:!bg-red-700"
            disabled={excluindo}
          >
            {excluindo ? "Excluindo…" : "Sim, excluir"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Componente: Estado vazio ───────────────────────────────────────────────────

function EstadoVazio({ aoNovo }) {
  return (
    <div className="text-center py-24 surgir">
      <div className="w-20 h-20 rounded-full bg-estagio grid place-items-center mx-auto mb-6 text-4xl">
        🎓
      </div>
      <h3 className="font-serif text-3xl mb-3">Nenhum estágio ainda</h3>
      <p className="text-suave mb-8 max-w-sm mx-auto">
        Cadastre o primeiro estágio para começar a acompanhar os alunos.
      </p>
      <button onClick={aoNovo} className="btn-primario">
        + Cadastrar estágio
      </button>
    </div>
  );
}

// ─── Tela principal ────────────────────────────────────────────────────────────

export default function EstagiosPage() {
  const queryClient = useQueryClient();

  const [modalAberto, setModalAberto] = useState(false);
  const [estagioEditando, setEstagioEditando] = useState(null);
  const [estagioExcluindo, setEstagioExcluindo] = useState(null);
  const [busca, setBusca] = useState("");
  const [filtroStatus, setFiltroStatus] = useState("Todos");

  // ── Listagem ──
  const { data: estagios = [], isLoading, isError } = useQuery({
    queryKey: ["estagios"],
    queryFn: listarEstagios,
  });

  // ── Salvar (criar ou editar) ──
  const mutSalvar = useMutation({
    mutationFn: salvarEstagio,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["estagios"] });
      queryClient.invalidateQueries({ queryKey: ["resumo"] });
      fecharModal();
    },
  });

  // ── Excluir ──
  const mutExcluir = useMutation({
    mutationFn: excluirEstagio,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["estagios"] });
      queryClient.invalidateQueries({ queryKey: ["resumo"] });
      setEstagioExcluindo(null);
    },
  });

  // ── Helpers de UI ──
  function abrirNovo() {
    mutSalvar.reset();
    setEstagioEditando(null);
    setModalAberto(true);
  }

  function abrirEditar(estagio) {
    mutSalvar.reset();
    setEstagioEditando(estagio);
    setModalAberto(true);
  }

  function fecharModal() {
    setModalAberto(false);
    setEstagioEditando(null);
  }

  // ── Filtro de busca e status ──
  const estagiosFiltrados = estagios.filter((e) => {
    const termo = busca.trim().toLowerCase();
    const passaBusca =
      !termo ||
      e.aluno?.toLowerCase().includes(termo) ||
      e.empresa?.toLowerCase().includes(termo) ||
      e.cargo?.toLowerCase().includes(termo);
    const passaStatus = filtroStatus === "Todos" || e.status === filtroStatus;
    return passaBusca && passaStatus;
  });

  // ── Render ──
  return (
    <Container>
      <PageHeader
        sobretitulo="Gestão"
        titulo="Estágios"
        subtitulo="Cadastre e acompanhe cada estágio do início ao fim."
        acao={
          <button onClick={abrirNovo} className="btn-primario">
            + Novo estágio
          </button>
        }
      />

      {/* Estado de carregamento */}
      {isLoading && (
        <div className="text-center py-20 text-suave surgir">
          <div className="w-8 h-8 rounded-full border-2 border-estagio-forte border-t-transparent animate-spin mx-auto mb-4" />
          Carregando estágios…
        </div>
      )}

      {/* Estado de erro */}
      {isError && (
        <div className="card !bg-empresa/20 !border-empresa-forte/30 text-empresa-forte text-sm surgir">
          <strong>Não foi possível carregar os estágios.</strong> Verifique se
          as chaves do Back4App estão no arquivo <code>.env.local</code>.
        </div>
      )}

      {/* Estado vazio */}
      {!isLoading && !isError && estagios.length === 0 && (
        <EstadoVazio aoNovo={abrirNovo} />
      )}

      {/* Campo de busca, filtros de status e tabela */}
      {!isLoading && !isError && estagios.length > 0 && (
        <div className="surgir space-y-6">
          {/* Busca + filtros */}
          <div className="flex flex-col lg:flex-row gap-4 lg:items-center justify-between">
            <input
              className="input lg:max-w-sm"
              placeholder="Buscar por aluno, empresa ou cargo…"
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
            />
            <div className="flex flex-wrap items-center gap-2">
              {["Todos", ...STATUS_OPCOES].map((status) => (
                <button
                  key={status}
                  onClick={() => setFiltroStatus(status)}
                  className={`badge cursor-pointer transition ${
                    filtroStatus === status
                      ? "bg-estagio-forte text-white"
                      : "bg-estagio text-estagio-forte hover:bg-estagio-forte/20"
                  }`}
                >
                  {status}
                </button>
              ))}
              <span className="text-suave text-sm ml-2">
                {estagiosFiltrados.length}{" "}
                {estagiosFiltrados.length === 1 ? "estágio" : "estágios"}
              </span>
            </div>
          </div>

          {/* Tabela — desktop */}
          <div className="hidden md:block card !p-0 overflow-hidden">
            <table className="tabela">
              <thead className="border-b border-linha">
                <tr>
                  <th>Aluno</th>
                  <th>Empresa / Cargo</th>
                  <th>Período</th>
                  <th>Carga</th>
                  <th>Status</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {estagiosFiltrados.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="text-center text-suave py-10">
                      Nenhum estágio encontrado com os filtros atuais.
                    </td>
                  </tr>
                ) : (
                  estagiosFiltrados.map((e) => (
                    <tr key={e.id} className="hover:bg-estagio/20 transition">
                      <td className="font-medium">{e.aluno}</td>
                      <td>
                        <span className="block">{e.empresa}</span>
                        <span className="text-suave text-xs">{e.cargo}</span>
                      </td>
                      <td className="text-suave text-xs whitespace-nowrap">
                        {formatarData(e.dataInicio)} → {formatarData(e.dataFim)}
                      </td>
                      <td className="text-suave">
                        {e.cargaHoraria ? `${e.cargaHoraria}h` : "—"}
                      </td>
                      <td>
                        <BadgeStatus status={e.status} />
                      </td>
                      <td>
                        <div className="flex gap-2 justify-end">
                          <button
                            onClick={() => abrirEditar(e)}
                            className="btn-secundario !py-1.5 !px-3 text-xs"
                          >
                            Editar
                          </button>
                          <button
                            onClick={() => {
                              mutExcluir.reset();
                              setEstagioExcluindo(e);
                            }}
                            className="btn-perigo !py-1.5 !px-3 text-xs"
                          >
                            Excluir
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Cards — mobile */}
          <div className="md:hidden space-y-4">
            {estagiosFiltrados.length === 0 ? (
              <p className="text-suave text-center py-8">
                Nenhum estágio encontrado com os filtros atuais.
              </p>
            ) : (
              estagiosFiltrados.map((e) => (
                <div key={e.id} className="card space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-medium">{e.aluno}</p>
                      <p className="text-suave text-sm">{e.empresa}</p>
                      <p className="text-suave text-xs">{e.cargo}</p>
                    </div>
                    <BadgeStatus status={e.status} />
                  </div>
                  <div className="flex flex-wrap gap-x-6 gap-y-1 text-xs text-suave border-t border-linha pt-3">
                    <span>
                      📅 {formatarData(e.dataInicio)} → {formatarData(e.dataFim)}
                    </span>
                    {e.cargaHoraria && <span>⏱ {e.cargaHoraria}h</span>}
                  </div>
                  <div className="flex gap-2 pt-1">
                    <button
                      onClick={() => abrirEditar(e)}
                      className="btn-secundario flex-1 text-xs !py-2"
                    >
                      Editar
                    </button>
                    <button
                      onClick={() => {
                        mutExcluir.reset();
                        setEstagioExcluindo(e);
                      }}
                      className="btn-perigo flex-1 text-xs !py-2"
                    >
                      Excluir
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* Modal de criação / edição */}
      {modalAberto && (
        <ModalEstagio
          inicial={estagioEditando}
          aoSalvar={(form) => mutSalvar.mutate(form)}
          aoFechar={fecharModal}
          salvando={mutSalvar.isPending}
          erro={mutSalvar.error?.message}
        />
      )}

      {/* Modal de confirmação de exclusão */}
      {estagioExcluindo && (
        <ConfirmarExclusao
          estagio={estagioExcluindo}
          aoConfirmar={() => mutExcluir.mutate(estagioExcluindo.id)}
          aoFechar={() => setEstagioExcluindo(null)}
          excluindo={mutExcluir.isPending}
          erro={mutExcluir.error?.message}
        />
      )}
    </Container>
  );
}
