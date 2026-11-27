import { redirect } from "next/navigation";

// A página inicial "/" manda direto para o painel
export default function Home() {
  redirect("/dashboard");
}
