import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource-variable/inter";
import "./globals.css";
import Providers from "./providers";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProtecaoDeRota from "@/components/ProtecaoDeRota";

export const metadata = {
  title: "EstágioDocs | Gestão de Documentos de Estágio",
  description: "Sistema para organizar estágios e seus documentos.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <Providers>
          <ProtecaoDeRota>
            <Navbar />
            <main className="flex-1 w-full">{children}</main>
            <Footer />
          </ProtecaoDeRota>
        </Providers>
      </body>
    </html>
  );
}
