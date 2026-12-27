import { Tema } from "../types";
import { load, save } from "./storage";

export function getTema(): Tema {
  const root = document.documentElement;
  if (root.dataset.theme === "dark" || root.dataset.theme === "light") {
    return root.dataset.theme;
  }
  const salvo = load<Tema | null>("ra-tema", null);
  if (salvo === "dark" || salvo === "light") {
    root.dataset.theme = salvo;
    return salvo;
  }
  return matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function alternarTema(): Tema {
  const atual = getTema();
  const proximo: Tema = atual === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = proximo;
  save("ra-tema", proximo);
  return proximo;
}
