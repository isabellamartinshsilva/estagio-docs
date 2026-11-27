// Conexão com o Back4App (Parse).
// Use sempre: const Parse = getParse();  — só dentro de componentes "use client".
import Parse from "parse";

let iniciado = false;

export function getParse() {
  if (!iniciado) {
    Parse.initialize(
      process.env.NEXT_PUBLIC_PARSE_APP_ID,
      process.env.NEXT_PUBLIC_PARSE_JS_KEY
    );
    Parse.serverURL = "https://parseapi.back4app.com/";
    iniciado = true;
  }
  return Parse;
}

// Conta quantos registros existem numa classe (retorna 0 se a classe ainda não existir)
export async function contarRegistros(nomeDaClasse) {
  const Parse = getParse();
  try {
    return await new Parse.Query(nomeDaClasse).count();
  } catch {
    return 0;
  }
}
