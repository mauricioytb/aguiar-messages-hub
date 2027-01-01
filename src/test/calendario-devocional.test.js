import { test, expect } from "bun:test";
import { dataDoCalendario, dataIsoDoCalendario, mesDoCalendario } from "../data/calendario-devocional";

test("o dia 1 de janeiro de 2027 permanece na sexta-feira", () => {
  const date = dataDoCalendario("2027-01-01");
  expect(date.getDay()).toBe(5);
  expect(dataIsoDoCalendario(date)).toBe("2027-01-01");
});

test("a navegação entre meses preserva o ano na virada", () => {
  const date = mesDoCalendario("2026-12", "2027-01-01");
  date.setMonth(date.getMonth() + 1);
  expect(dataIsoDoCalendario(date)).toBe("2027-01-01");
});

test("um mês inválido usa o mês da leitura inicial", () => {
  expect(dataIsoDoCalendario(mesDoCalendario("2027-13", "2027-01-01"))).toBe("2027-01-01");
});