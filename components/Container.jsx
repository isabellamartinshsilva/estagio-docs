// Centraliza o conteúdo da página com as margens certas. Envolva sua tela com ele.
export default function Container({ children }) {
  return <div className="max-w-6xl mx-auto px-6 py-14">{children}</div>;
}
