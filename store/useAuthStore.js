// ESTADO GLOBAL (Zustand) — responsável: André
// Guardamos aqui o usuário logado, para qualquer tela saber quem está usando o sistema.
// Fica salvo no navegador (persist), então o login não se perde ao recarregar a página.
import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useAuthStore = create(
  persist(
    (set) => ({
      usuario: null, // { id, nome, email }

      // chamar depois do login: setUsuario({ id, nome, email })
      setUsuario: (usuario) => set({ usuario }),

      // chamar no logout
      limparUsuario: () => set({ usuario: null }),
    }),
    { name: "estagio-docs-auth" }
  )
);
