import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // El resultado es el final de la partida, en `/quiz`. Antes era una pantalla aparte (#268).
      { source: "/quiz/resultado", destination: "/quiz", permanent: false },
    ];
  },
};

export default nextConfig;
