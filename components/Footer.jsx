"use client";

import { usePathname } from "next/navigation";
import { SEM_NAVBAR } from "./Navbar";

export default function Footer() {
  const pathname = usePathname();
  if (SEM_NAVBAR.includes(pathname)) return null;

  return (
    <footer className="border-t border-linha mt-20">
      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col sm:flex-row justify-between gap-2 text-xs text-suave">
        <p>
          <span className="font-serif text-base text-tinta">EstágioDocs</span> · Gestão de
          documentos de estágio
        </p>
        <p>Projeto Front-End · Unicap 2026</p>
      </div>
    </footer>
  );
}
