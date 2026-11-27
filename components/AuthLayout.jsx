import Link from "next/link";

// Layout das telas de login, cadastro e esqueci minha senha (tela dividida em duas metades).
// Uso: <AuthLayout titulo="Entrar" subtitulo="..."> ...formulário... </AuthLayout>
export default function AuthLayout({ titulo, subtitulo, children }) {
  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* Lado esquerdo: formulário */}
      <div className="flex flex-col px-6 sm:px-16 py-10">
        <Link href="/login" className="font-serif text-2xl tracking-tight">
          Estágio<span className="italic text-suave">Docs</span>
        </Link>
        <div className="flex-1 flex items-center">
          <div className="w-full max-w-sm surgir">
            <h1 className="titulo !text-5xl">{titulo}</h1>
            {subtitulo && <p className="text-suave mt-3 mb-10">{subtitulo}</p>}
            {children}
          </div>
        </div>
      </div>

      {/* Lado direito: bloco decorativo com as cores do sistema */}
      <div className="hidden lg:flex relative overflow-hidden bg-tinta text-white p-16 flex-col justify-end">
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-documento opacity-90" />
        <div className="absolute top-40 right-56 w-56 h-56 rounded-full bg-estagio opacity-90" />
        <div className="absolute top-16 left-16 w-32 h-32 rounded-full bg-aviso opacity-90" />
        <div className="absolute bottom-56 right-16 w-40 h-40 rounded-full bg-empresa opacity-90" />
        <p className="relative sobretitulo !text-white/60 mb-4">Gestão de estágio</p>
        <p className="relative font-serif text-5xl leading-tight max-w-md">
          Todos os seus documentos de estágio, <span className="italic">no mesmo lugar.</span>
        </p>
      </div>
    </div>
  );
}
