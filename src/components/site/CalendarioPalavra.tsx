import { useNavigate } from "@tanstack/react-router";
import { ptBR } from "date-fns/locale";

import { Calendar } from "@/components/ui/calendar";
import { dataDoCalendario, dataIsoDoCalendario, mesDoCalendario } from "@/data/calendario-devocional";
import { dataPorExtenso, dias } from "@/data/devocional";

export function CalendarioPalavra({ hoje, inicial, mes }: { hoje: string; inicial: string; mes: string | undefined }) {
  const navigate = useNavigate({ from: "/palavra-de-cada-dia/" });
  const month = mesDoCalendario(mes, inicial);
  const mesIso = dataIsoDoCalendario(month).slice(0, 7);
  const leituras = dias.filter((dia) => dia.data.startsWith(mesIso));

  return (
    <section aria-labelledby="calendario-titulo" className="mt-12 rounded-2xl border border-border/60 bg-card p-4 sm:p-8">
      <div className="mb-6">
        <p className="text-xs font-semibold tracking-[0.2em] text-accent uppercase">Escolha sua leitura</p>
        <h2 id="calendario-titulo" className="mt-2 font-display text-2xl tracking-wide text-foreground uppercase">Calendário da Palavra</h2>
        <p className="mt-2 text-sm text-muted-foreground">Toque em um dia destacado para ler a Palavra de Cada Dia.</p>
      </div>
      <div className="mx-auto max-w-xl">
        <Calendar
          locale={ptBR}
          mode="single"
          month={month}
          today={dataDoCalendario(hoje)}
          showOutsideDays={false}
          disabled={(date) => !dias.some((dia) => dia.data === dataIsoDoCalendario(date))}
          modifiers={{ disponivel: dias.map((dia) => dataDoCalendario(dia.data)) }}
          modifiersClassNames={{ disponivel: "rounded-md bg-primary text-primary-foreground font-semibold" }}
          className="w-full bg-transparent [--cell-size:2.5rem] sm:[--cell-size:3rem]"
          classNames={{ root: "w-full", caption_label: "text-base font-semibold capitalize", today: "rounded-md ring-2 ring-accent ring-inset" }}
          labels={{
            labelPrevious: () => "Mês anterior",
            labelNext: () => "Próximo mês",
            labelDayButton: (date) => {
              const iso = dataIsoDoCalendario(date);
              const dia = dias.find((item) => item.data === iso);
              return `${dataPorExtenso(iso)} — ${dia?.titulo ?? "Sem leitura"}`;
            },
          }}
          onMonthChange={(date) => { void navigate({ search: { mes: dataIsoDoCalendario(date).slice(0, 7) }, resetScroll: false }); }}
          onSelect={(date) => {
            if (!date) return;
            const data = dataIsoDoCalendario(date);
            if (dias.some((dia) => dia.data === data)) {
              void navigate({ to: "/palavra-de-cada-dia/$data", params: { data } });
            }
          }}
        />
        <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 border-t border-border/60 pt-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-2"><span aria-hidden="true" className="size-3 rounded-sm bg-primary" />Leitura disponível</span>
          <span className="flex items-center gap-2"><span aria-hidden="true" className="size-3 rounded-sm ring-2 ring-accent ring-inset" />Hoje</span>
        </div>
        <p aria-live="polite" className="mt-3 text-sm text-muted-foreground">
          {leituras.length === 0 ? "Ainda não há leituras disponíveis neste mês." : `${leituras.length} ${leituras.length === 1 ? "leitura disponível" : "leituras disponíveis"} neste mês.`}
        </p>
      </div>
    </section>
  );
}