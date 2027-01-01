/** Datas locais mantêm a posição dos dias no calendário em qualquer fuso. */
export function dataDoCalendario(iso: string): Date {
  const [ano = 2027, mes = 1, dia = 1] = iso.split("-").map(Number);
  return new Date(ano, mes - 1, dia, 12);
}

export function dataIsoDoCalendario(data: Date): string {
  return `${String(data.getFullYear()).padStart(4, "0")}-${String(data.getMonth() + 1).padStart(2, "0")}-${String(data.getDate()).padStart(2, "0")}`;
}

export function mesDoCalendario(mes: string | undefined, fallback: string): Date {
  if (mes && /^\d{4}-(0[1-9]|1[0-2])$/.test(mes) && Number(mes.slice(0, 4)) >= 100) {
    return dataDoCalendario(`${mes}-01`);
  }
  return dataDoCalendario(`${fallback.slice(0, 7)}-01`);
}