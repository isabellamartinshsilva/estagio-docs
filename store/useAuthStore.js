// ESTADO GLOBAL (Zustand) — responsável: André
//
// O que fica no estado global:
//   - usuario: quem está logado { id, nome, email, perfil }
//   - as ações de autenticação (entrar, cadastrar, sair), para qualquer tela poder usar
//
// Fica salvo no navegador (persist), então o login não se perde ao recarregar a página.
// A sessão de verdade é do Parse (Back4App); aqui guardamos só os dados para mostrar na tela.
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { getParse } from "@/lib/parse";

// Transforma o Parse.User no objeto simples que guardamos no estado
function paraUsuario(parseUser) {
  return {
    id: parseUser.id,
    nome: parseUser.get("nome") || parseUser.get("username"),
    email: parseUser.get("email"),
    perfil: parseUser.get("perfil") || "Estagiário",
  };
}

// Mensagens de erro do Parse traduzidas para o usuário
export function mensagemDeErro(erro) {
  switch (erro?.code) {
    case 100:
      return "Sem conexão com o servidor. Verifique sua internet.";
    case 101:
      return "E-mail ou senha incorretos.";
    case 125:
      return "Digite um e-mail válido.";
    case 202:
    case 203:
      return "Já existe uma conta com este e-mail.";
    case 205:
      return "Não encontramos uma conta com este e-mail.";
    default:
      return erro?.message || "Algo deu errado. Tente novamente.";
  }
}

export const useAuthStore = create(
  persist(
    (set) => ({
      usuario: null, // { id, nome, email, perfil }

      // Usado pelas telas para mostrar/guardar o usuário
      setUsuario: (usuario) => set({ usuario }),
      limparUsuario: () => set({ usuario: null }),

      // LOGIN: o e-mail é usado como username no Parse
      entrar: async (email, senha) => {
        const Parse = getParse();
        const parseUser = await Parse.User.logIn(email.trim().toLowerCase(), senha);
        const usuario = paraUsuario(parseUser);
        set({ usuario });
        return usuario;
      },

      // CADASTRO: cria o usuário no Back4App (classe _User) e já deixa logado
      cadastrar: async ({ nome, email, senha, perfil }) => {
        const Parse = getParse();
        const emailLimpo = email.trim().toLowerCase();
        const novo = new Parse.User();
        novo.set("username", emailLimpo);
        novo.set("email", emailLimpo);
        novo.set("password", senha);
        novo.set("nome", nome.trim());
        novo.set("perfil", perfil);
        await novo.signUp();
        const usuario = paraUsuario(novo);
        set({ usuario });
        return usuario;
      },

      // LOGOUT: encerra a sessão no Back4App e limpa o estado
      sair: async () => {
        const Parse = getParse();
        try {
          await Parse.User.logOut();
        } catch {
          // mesmo se a sessão já tiver expirado, limpamos o usuário local
        }
        set({ usuario: null });
      },

      // ESQUECI MINHA SENHA: o Back4App envia um e-mail com o link para criar nova senha
      recuperarSenha: async (email) => {
        const Parse = getParse();
        await Parse.User.requestPasswordReset(email.trim().toLowerCase());
      },

      // Confere se a sessão do Parse ainda existe (ex.: depois de limpar o navegador)
      sincronizar: () => {
        const Parse = getParse();
        const atual = Parse.User.current();
        set({ usuario: atual ? paraUsuario(atual) : null });
      },
    }),
    {
      name: "estagio-docs-auth",
      partialize: (estado) => ({ usuario: estado.usuario }), // só o usuário vai para o localStorage
    }
  )
);
