export default {
  content: ["./index.html", "./src/**/*.{ts,js}"],
  theme: {
    extend: {
      fontFamily: {
        titulo: ["Archivo", "system-ui", "sans-serif"],
      },
      colors: {
        fundo: "rgb(var(--fundo) / <alpha-value>)",
        superficie: "rgb(var(--superficie) / <alpha-value>)",
        tinta: "rgb(var(--tinta) / <alpha-value>)",
        suave: "rgb(var(--suave) / <alpha-value>)",
        linha: "rgb(var(--linha) / <alpha-value>)",
        borda: "rgb(var(--borda) / <alpha-value>)",
        marca: "rgb(var(--marca) / <alpha-value>)",
        solida: "rgb(var(--solida) / <alpha-value>)",
        risco: "rgb(var(--risco) / <alpha-value>)",
        ambar: "rgb(var(--ambar) / <alpha-value>)",
        ok: "rgb(var(--ok) / <alpha-value>)",
        neutro: "rgb(var(--neutro) / <alpha-value>)",
      },
    },
  },
  plugins: [],
};
