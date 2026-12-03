import type { Metadata as Metadatos } from "next";
import type { ReactNode as NodoReact } from "react";
import "./estilos.css";

export const metadata: Metadatos = {
  title: "Grano a Taza | Café y comunidad",
  description:
    "Una cafetería de especialidad y una comunidad para compartir café, historias y sabores.",
};

export default function DisposicionRaiz({ children }: { children: NodoReact }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
