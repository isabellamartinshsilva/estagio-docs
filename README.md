# EstágioDocs: Gestão de Documentos de Estágio

Projeto Final da disciplina **Programação Front-End** (Unicap, 2026).
Um sistema para organizar estágios e seus documentos (termos de compromisso, planos de atividades e relatórios), com empresas, orientadores e avisos de prazos.

## 👥 Equipe

| Integrante | Responsabilidade |
|---|---|
| **Isabella Martins** | Dashboard (entidade *Aviso*), barra de navegação, README, deploy na Vercel e vídeo |
| **Raisa Alves** | Telas de Empresas e detalhe da empresa (entidade *Empresa*), PDF da apresentação |
| **João Pedro Couto** | CRUD de Estágios (entidade *Estagio*) |
| **Lucca Matheus** | CRUD de Documentos (entidade *Documento*) |
| **André Madruga** | Login, cadastro, logout, esqueci minha senha, estado global do usuário (Zustand) e Orientadores (entidade *Orientador*) |

## 🛠️ Tecnologias

- **Next.js** (App Router) + **React**
- **Tailwind CSS** (fontes Instrument Serif + Inter)
- **Back4App** (Parse) como back-end e banco de dados
- **TanStack Query** para buscar e salvar dados
- **Zustand** para o estado global (usuário logado)

## 🗂️ Entidades no Back4App

| Classe | Campos | Tipo de tela |
|---|---|---|
| `Estagio` | aluno, empresa, cargo, dataInicio, dataFim, cargaHoraria, status | CRUD completo |
| `Documento` | titulo, tipo, estagio, dataEntrega, status, observacao | CRUD completo |
| `Empresa` | nome, cnpj, cidade, area, contato | Exibição |
| `Orientador` | nome, email, departamento | Exibição |
| `Aviso` | titulo, descricao, prazo | Exibição |

## 📄 Páginas

| Rota | Tela | Responsável |
|---|---|---|
| `/dashboard` | Painel com resumo e avisos | Isabella |
| `/login`, `/cadastro`, `/esqueci-senha` | Autenticação | André |
| `/orientadores` | Lista de orientadores | André |
| `/estagios` | CRUD de estágios | João Pedro |
| `/documentos` | CRUD de documentos | Lucca |
| `/empresas`, `/empresas/[id]` | Empresas e detalhe | Raisa |

## ▶️ Como rodar

```bash
npm install
cp .env.example .env.local   # depois cole as chaves do Back4App no .env.local
npm run dev
```

Acesse http://localhost:3000

## 🤝 Como a equipe trabalha (importante para os commits)

1. Crie uma branch com o seu nome: `git checkout -b joao`
2. Faça commits pequenos da sua parte: `git commit -m "CRUD de estágios: listagem"`
3. Envie: `git push origin joao` e abra um Pull Request no GitHub

### Padrões do código

- Conexão com o Back4App: `import { getParse } from "@/lib/parse"` e depois `const Parse = getParse();`
- Usuário logado: `const usuario = useAuthStore((s) => s.usuario);`
- Toda tela fica dentro de `<Container>` e começa com `<PageHeader sobretitulo="..." titulo="..." subtitulo="..." />`
- Classes de CSS prontas (em `app/globals.css`): `titulo`, `sobretitulo`, `card`, `btn-primario`, `btn-secundario`, `btn-perigo`, `input`, `label`, `badge`, `tabela`
- Telas de login/cadastro/esqueci-senha usam `<AuthLayout titulo="..." subtitulo="...">`

### 🎨 Cores de cada parte

| Parte | Fundo clarinho | Cor forte (textos e detalhes) |
|---|---|---|
| Estágios | `bg-estagio` | `text-estagio-forte` |
| Documentos | `bg-documento` | `text-documento-forte` |
| Empresas | `bg-empresa` | `text-empresa-forte` |
| Orientadores | `bg-orientador` | `text-orientador-forte` |
| Avisos | `bg-aviso` | `text-aviso-forte` |

Base: `bg-tinta` (preto), `bg-papel` (fundo), `border-linha` (bordas), `text-suave` (texto cinza).
