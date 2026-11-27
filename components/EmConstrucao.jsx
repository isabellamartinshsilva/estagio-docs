// Aviso temporário para as telas que ainda serão feitas. Apague quando implementar a sua tela.
export default function EmConstrucao({ responsavel, tarefas = [] }) {
  return (
    <div className="card border-dashed surgir">
      <p className="sobretitulo">Em construção · {responsavel}</p>
      {tarefas.length > 0 && (
        <ul className="mt-4 space-y-2 text-sm">
          {tarefas.map((t) => (
            <li key={t} className="flex gap-3">
              <span className="text-suave">○</span>
              {t}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
