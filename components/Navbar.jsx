"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useAuthStore } from "@/store/useAuthStore";

// Links entre as páginas (Next Router). Cada um com a cor da sua parte.
const LINKS = [
  { href: "/dashboard", label: "Início", cor: "bg-aviso-forte" },
  { href: "/estagios", label: "Estágios", cor: "bg-estagio-forte" },
  { href: "/documentos", label: "Documentos", cor: "bg-documento-forte" },
  { href: "/empresas", label: "Empresas", cor: "bg-empresa-forte" },
  { href: "/orientadores", label: "Orientadores", cor: "bg-orientador-forte" },
];

// Páginas onde a barra NÃO aparece
export const SEM_NAVBAR = ["/login", "/cadastro", "/esqueci-senha"];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const usuario = useAuthStore((s) => s.usuario);
  const sairDaConta = useAuthStore((s) => s.sair);
  const [menuAberto, setMenuAberto] = useState(false);

  useEffect(() => setMenuAberto(false), [pathname]);

  if (SEM_NAVBAR.includes(pathname)) return null;

  // LOGOUT (André): encerra a sessão no Back4App, limpa o Zustand e volta para o login
  async function sair() {
    await sairDaConta();
    router.push("/login");
  }

  return (
    <header className="sticky top-0 z-30 bg-papel/80 backdrop-blur-md border-b border-linha">
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-6">
        <Link href="/dashboard" className="font-serif text-2xl tracking-tight">
          Estágio<span className="italic text-suave">Docs</span>
        </Link>

        <ul className="hidden md:flex items-center gap-7">
          {LINKS.map((link) => {
            const ativo = pathname.startsWith(link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`group flex items-center gap-2 text-sm transition ${
                    ativo ? "text-tinta" : "text-suave hover:text-tinta"
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${link.cor} transition ${
                      ativo ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                    }`}
                  />
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="hidden md:flex items-center gap-3">
          {usuario && (
            <span className="hidden lg:block text-right leading-tight">
              <span className="block text-sm">{usuario.nome}</span>
              <span className="block text-xs text-suave">{usuario.perfil}</span>
            </span>
          )}
          {usuario && (
            <span
              title={usuario.nome}
              className="grid place-items-center w-9 h-9 rounded-full bg-documento text-documento-forte text-sm font-medium"
            >
              {usuario.nome?.[0]?.toUpperCase()}
            </span>
          )}
          <button onClick={sair} className="btn-secundario !py-2">
            Sair
          </button>
        </div>

        <button
          className="md:hidden text-2xl"
          onClick={() => setMenuAberto(!menuAberto)}
          aria-label="Abrir menu"
        >
          {menuAberto ? "×" : "≡"}
        </button>
      </nav>

      {menuAberto && (
        <ul className="md:hidden px-6 pb-6 space-y-1">
          {LINKS.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="flex items-center gap-3 py-2 font-serif text-2xl">
                <span className={`w-2 h-2 rounded-full ${link.cor}`} />
                {link.label}
              </Link>
            </li>
          ))}
          <li className="pt-3">
            <button onClick={sair} className="btn-secundario">
              Sair
            </button>
          </li>
        </ul>
      )}
    </header>
  );
}
