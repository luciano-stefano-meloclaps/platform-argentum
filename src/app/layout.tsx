import type { Metadata } from "next";
import { Cormorant_Garamond, Literata, Lora, Montserrat } from "next/font/google";

import "./globals.css";
import { Header } from "./header.tsx";

/*
 * Cormorant Garamond y Lora son las dos familias de las pantallas sin migrar,
 * auto-hospedadas con `next/font/google` (ADR 0032, antes 0008): sin esto, el
 * `@import` a Google Fonts haría una petición a un tercero desde el
 * navegador del chico y produciría salto de layout.
 *
 * Cada una expone su variable CSS, que el bloque `@theme` de `globals.css`
 * referencia como `--font-titulo` y `--font-cuerpo`. Los pesos que usa la
 * escala tipográfica son 400 y 600 para Cormorant Garamond (400 para display/h1/h2 y cifras destacadas
 * por el ADR 0015 — `.au`, las cifras del hero y su `<h1>` en `font-normal`
 * no llevan ninguna otra clase de peso, así que dependen de que el 400 esté
 * realmente cargado; 600 para h3 y kickers), 400/500/600 para Lora (cuerpo,
 * label, botón, meta). Cormorant Garamond carga además la itálica: el único peso con
 * el que se usa `italic` en la interfaz es el 400 (epíteto y pie de
 * imagen de la ficha, hint y nota de cierre de `/tarjetas`, pista del quiz,
 * meta de las láminas, resumen del resultado; todos `font-titulo` sin clase
 * de peso). Sin la itálica el navegador fabricaba una oblicua sintética, que
 * deforma el trazo fino/grueso de la fuente. Lora no se usa en itálica en
 * ningún componente, así que no la carga.
 *
 * En esas pantallas, Lora viste toda la interfaz (ADR 0015, giro
 * museístico v2 — sistema-de-diseno-v2.md §4): no solo el cuerpo de
 * lectura largo de una ficha, sino también labels, botones, chips,
 * metadatos y cifras de dashboard. Lora trae 400/500/600/700 como pesos
 * estáticos nativos (verificado contra el `font-data.json` que empaqueta
 * `next/font/google`), así que estos tres pesos no producen negrita
 * sintética — mismo criterio que ya se aplicó a Cormorant Garamond en el
 * ADR 0008. El riesgo que el ADR 0015 deja documentado y sin resolver por
 * adelantado es de legibilidad a tamaño chico y de `tabular-nums`, no de
 * disponibilidad de peso.
 */
const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  /*
   * Sin `weight`: la fuente variable, con todos sus pesos. El sistema de diseño
   * nuevo suma el 500 itálica (ADR 0032, estilo `cita`), y es el mismo archivo
   * que ya se descargaba.
   *
   * No conviene volver a una lista de pesos. Para esos pedidos Google responde
   * a veces con direcciones `/l/font?kit=…&skey=…`, que Turbopack no sabe leer:
   * `next dev` y `next build` fallan al azar con «Can't resolve
   * '@vercel/turbopack-next/internal/font/google/font'».
   */
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-cormorant-garamond",
});

const lora = Lora({
  subsets: ["latin"],
  /*
   * Lora sí conserva la lista, con ese riesgo, hasta que se retire (#273): hay
   * textos que piden 700 y hoy se ven en 600. Con la variable, engrosarían.
   */
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-lora",
});

/*
 * Las dos familias que suma el sistema de diseño Argentum (ADR 0032):
 * Montserrat para la interfaz (500, 600 y 700) y Literata para la lectura (400
 * y 600). Conviven con Lora hasta que migren todas las pantallas. Van sin
 * `weight` por lo mismo que Cormorant Garamond.
 *
 * Montserrat se precarga: la usa la barra, que está en todas las pantallas.
 * Literata va con `preload: false` mientras ninguna pantalla la use: precargarla
 * haría que toda visita baje un archivo sin un solo texto que lo necesite. El
 * ticket que la lleve a su primera pantalla le quita esta línea.
 *
 * Literata va sin su eje de tamaño óptico (`opsz`), que el sistema sí pide en
 * `bundle.css`: con él, el archivo pasa de 53 a 110 KB, y a los 13 y 17px de
 * sus dos estilos el dibujo es casi igual al que trae por defecto, de 14.
 */
const montserrat = Montserrat({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-montserrat",
});

const literata = Literata({
  subsets: ["latin"],
  display: "swap",
  preload: false,
  variable: "--font-literata",
});

export const metadata: Metadata = {
  title: "Argentum",
  description: "Argentum",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${cormorantGaramond.variable} ${lora.variable} ${montserrat.variable} ${literata.variable}`}
    >
      {/*
       * Fondo y tipografía por defecto del documento: `bg-crema` (nunca
       * blanco puro, sistema de diseño §3) y `font-cuerpo` (Lora, ADR 0015).
       * Es la aplicación mínima que hace falta para que los tokens de la
       * marca dejen de ser solo declaración y pasen a estar en uso; no
       * agrega ninguna pantalla ni componente.
       */}
      <body className="flex min-h-dvh flex-col bg-crema font-cuerpo text-texto-cuerpo">
        {/*
         * Header sitewide (expansión de alcance de esta conversación, ver
         * `header.tsx`): aparece en toda pantalla, no solo en la home, por
         * eso vive acá y no en `page.tsx`.
         *
         * `min-h-dvh flex flex-col` acá, en el `<body>`, y no en el `<Hero>`:
         * el conjunto Header + Hero tiene que ocupar exactamente el
         * viewport completo, con el Header en su alto natural arriba y la
         * caja celeste del Hero (ver `hero.tsx`) rellenando el resto hasta
         * el borde inferior. Ponerle `min-h-dvh` al Hero por separado (como
         * se hizo antes) suma su propio 100dvh al alto del Header y el
         * conjunto termina pasándose de la ventana. El Header no lleva
         * `flex-1` ni `min-h`: se queda en su alto natural, y es el Hero
         * (que sí tiene `flex-1`) el que absorbe el espacio sobrante. Si
         * `page.tsx` agrega más secciones después del Hero (como
         * `SalasDelCatalogo`), quedan fuera de este cálculo: el `flex-1`
         * vive en el propio `<Hero>`, no en `<main>` ni en `{children}`,
         * así que esas secciones siguen apareciendo debajo con scroll
         * normal, sin que este layout les robe espacio.
         */}
        <Header />
        {children}
      </body>
    </html>
  );
}
