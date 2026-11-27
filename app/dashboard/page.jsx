"use client";

// TELA DA ISABELLA — Dashboard
// Exibe a entidade "Aviso" (título, descrição, prazo) e um resumo das outras entidades.
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { getParse, contarRegistros } from "@/lib/parse";
import { useAuthStore } from "@/store/useAuthStore";
import Container from "@/components/Container";

// ---------- Busca de dados (TanStack Query) ----------

async function buscarAvisos() {
  const Parse = getParse();
  const query = new Parse.Query("Aviso");
  query.ascending("prazo");
  const resultados = await query.find();
  return resultados.map((aviso) => ({
    id: aviso.id,
    titulo: aviso.get("titulo"),
    descricao: aviso.get("descricao"),
    prazo: aviso.get("prazo"), // campo do tipo Date no Back4App
  }));
}

async function buscarResumo() {
  const [estagios, documentos, empresas, orientadores] = await Promise.all([
    contarRegistros("Estagio"),
    contarRegistros("Documento"),
    contarRegistros("Empresa"),
    contarRegistros("Orientador"),
  ]);
  return { estagios, documentos, empresas, orientadores };
}

// ---------- Funções de apoio ----------

function saudacao() {
  const hora = new Date().getHours();
  if (hora < 12) return "Bom dia";
  if (hora < 18) return "Boa tarde";
  return "Boa noite";
}

function diasAte(data) {
  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);
  const alvo = new Date(data);
  alvo.setHours(0, 0, 0, 0);
  return Math.round((alvo - hoje) / (1000 * 60 * 60 * 24));
}

function SeloPrazo({ prazo }) {
  if (!prazo) return null;
  const dias = diasAte(prazo);
  let estilo = "bg-estagio text-estagio-forte";
  let texto = `Faltam ${dias} dias`;
  if (dias < 0) {
    estilo = "bg-linha text-suave";
    texto = "Encerrado";
  } else if (dias === 0) {
    estilo = "bg-empresa text-empresa-forte";
    texto = "Vence hoje";
  } else if (dias <= 7) {
    estilo = "bg-aviso text-aviso-forte";
    texto = dias === 1 ? "Falta 1 dia" : `Faltam ${dias} dias`;
  }
  return (
    <span className={`badge ${estilo}`}>
      <span className="w-1.5 h-1.5 rounded-full bg-current" />
      {texto}
    </span>
  );
}

// Cada card do resumo tem a cor da sua parte do sistema
const CARDS = [
  { chave: "estagios", titulo: "Estágios", href: "/estagios", fundo: "bg-estagio", texto: "text-estagio-forte" },
  { chave: "documentos", titulo: "Documentos", href: "/documentos", fundo: "bg-documento", texto: "text-documento-forte" },
  { chave: "empresas", titulo: "Empresas", href: "/empresas", fundo: "bg-empresa", texto: "text-empresa-forte" },
  { chave: "orientadores", titulo: "Orientadores", href: "/orientadores", fundo: "bg-orientador", texto: "text-orientador-forte" },
];

// ---------- Tela ----------

export default function DashboardPage() {
  const usuario = useAuthStore((s) => s.usuario);
  const avisos = useQuery({ queryKey: ["avisos"], queryFn: buscarAvisos });
  const resumo = useQuery({ queryKey: ["resumo"], queryFn: buscarResumo });

  const hoje = new Date().toLocaleDateString("pt-BR", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  return (
    <Container>
      {/* Saudação */}
      <section className="surgir mb-14">
        <p className="sobretitulo mb-5">{hoje}</p>
        <h1 className="titulo max-w-3xl">
          {saudacao()}
          {usuario ? `, ${usuario.nome}` : ""}.{" "}
          <span className="italic text-suave">Vamos organizar seu estágio?</span>
        </h1>
      </section>

      {/* Resumo colorido */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-20">
        {CARDS.map((card, i) => (
          <Link
            key={card.chave}
            href={card.href}
            style={{ animationDelay: `${i * 80}ms` }}
            className={`surgir group rounded-3xl p-6 ${card.fundo} hover:-translate-y-1 transition duration-300`}
          >
            <p className={`text-sm font-medium ${card.texto}`}>{card.titulo}</p>
            <p className="font-serif text-6xl mt-8 text-tinta">
              {resumo.isLoading ? "–" : resumo.data?.[card.chave] ?? 0}
            </p>
            <p className={`text-sm mt-2 ${card.texto} opacity-0 group-hover:opacity-100 transition`}>
              Ver todos →
            </p>
          </Link>
        ))}
      </section>

      {/* Avisos */}
      <section className="grid lg:grid-cols-3 gap-10">
        <div>
          <p className="sobretitulo mb-4">Fique atento</p>
          <h2 className="font-serif text-4xl leading-tight">
            Avisos e <span className="italic">prazos</span>
          </h2>
          <p className="text-suave mt-4">
            As próximas entregas do estágio, da mais urgente para a mais distante.
          </p>
        </div>

        <div className="lg:col-span-2">
          {avisos.isLoading && <p className="text-suave">Carregando avisos...</p>}

          {avisos.isError && (
            <div className="card !bg-empresa/40 !border-empresa text-empresa-forte text-sm">
              Não foi possível carregar os avisos. Verifique as chaves do Back4App no
              arquivo .env.local.
            </div>
          )}

          {avisos.data?.length === 0 && (
            <p className="text-suave">Nenhum aviso cadastrado.</p>
          )}

          <ul className="divide-y divide-linha border-y border-linha">
            {avisos.data?.map((aviso) => (
              <li key={aviso.id} className="py-7 flex flex-col sm:flex-row gap-4 sm:gap-8 group">
                {aviso.prazo && (
                  <div className="sm:w-20 shrink-0">
                    <p className="font-serif text-5xl leading-none">
                      {new Date(aviso.prazo).getDate().toString().padStart(2, "0")}
                    </p>
                    <p className="sobretitulo mt-1">
                      {new Date(aviso.prazo).toLocaleDateString("pt-BR", { month: "short" }).replace(".", "")}
                    </p>
                  </div>
                )}
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <h3 className="text-lg font-medium">{aviso.titulo}</h3>
                    <SeloPrazo prazo={aviso.prazo} />
                  </div>
                  <p className="text-suave">{aviso.descricao}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </Container>
  );
}
