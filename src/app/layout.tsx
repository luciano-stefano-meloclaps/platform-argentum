import type { Metadata } from "next";
import { Cormorant_Garamond, Lora, Montserrat } from "next/font/google";

import "./globals.css";

/*
 * Las tres familias del sistema de diseño (ADR 0033), auto-hospedadas con
 * `next/font/google`: el `@import` a Google Fonts que trae el sistema haría una
 * petición a un tercero desde el navegador del lector. Cada una expone una
 * variable CSS que `globals.css` toma como `--ar-fuente-*`.
 *
 * Las pantallas sin migrar usan las dos primeras con otros nombres,
 * `font-titulo` y `font-cuerpo`, y Lora además en peso 500.
 *
 * Van sin `weight`: es la fuente variable, con todos sus pesos. No conviene
 * volver a una lista. Para esos pedidos Google responde a veces con direcciones
 * `/l/font?kit=…&skey=…`, que Turbopack no sabe leer: `next dev` y `next build`
 * fallan al azar con «Can't resolve
 * '@vercel/turbopack-next/internal/font/google/font'». A cambio, el peso lo cuida
 * quien escribe la clase: los del sistema son 400 y 600.
 *
 * La itálica se carga en las dos que la usan. Sin ella el navegador inclina la
 * redonda, que deforma el trazo.
 */
const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-cormorant-garamond",
});

const lora = Lora({
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-lora",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-montserrat",
});

export const metadata: Metadata = {
  title: "Argentum",
  description: "Argentum",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${cormorantGaramond.variable} ${lora.variable} ${montserrat.variable}`}>
      {/*
       * El fondo y la letra son los de las pantallas sin migrar. Una pantalla
       * migrada pone los suyos con `ar-pantalla`, y el cierre de la migración
       * (#273) los pasa acá.
       *
       * La barra no está en este layout: la lleva cada pantalla, porque en el
       * diseño a veces va adentro del marco de la portada (`barra.tsx`).
       *
       * `flex min-h-dvh flex-col` deja que una pantalla corta ocupe con `flex-1`
       * todo el alto que la barra no usa.
       */}
      <body className="flex min-h-dvh flex-col bg-crema font-cuerpo text-texto-cuerpo">{children}</body>
    </html>
  );
}
