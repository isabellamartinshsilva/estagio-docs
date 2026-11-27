// Cabeçalho padrão das telas.
// Uso: <PageHeader sobretitulo="Gestão" titulo="Estágios" subtitulo="..." acao={<button className="btn-primario">Novo</button>} />
export default function PageHeader({ sobretitulo, titulo, subtitulo, acao }) {
  return (
    <div className="surgir flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 mb-10 border-b border-linha">
      <div className="max-w-2xl">
        {sobretitulo && <p className="sobretitulo mb-4">{sobretitulo}</p>}
        <h1 className="titulo">{titulo}</h1>
        {subtitulo && <p className="text-suave text-lg mt-4">{subtitulo}</p>}
      </div>
      {acao}
    </div>
  );
}
