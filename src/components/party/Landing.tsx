import { useState, type MouseEvent, type ReactNode } from "react";
import { Calendar, Clock, MapPin, Shirt, Trophy, Sparkles, ShieldCheck, Minus, Plus, Instagram, Disc3, Send } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { totalEur, validateReservation, whatsappUrl, TICKET_PRICE_EUR, type Reservation } from "@/lib/reservation";

type Decade = "80" | "90" | "2000";
const DECADES: { id: Decade; label: string }[] = [
  { id: "80", label: "80s SYNTHWAVE" },
  { id: "90", label: "90s ARCADE" },
  { id: "2000", label: "2000s Y2K" },
];
const MAPS = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Club Árabe Sierra Maestra, Maracaibo, Zulia");

function DecadeSwitch({ decade, set, compact }: { decade: Decade; set: (d: Decade) => void; compact?: boolean }) {
  return (
    <div className="panel inline-flex gap-1 p-1">
      {DECADES.map((d) => (
        <button key={d.id} onClick={() => set(d.id)} aria-pressed={decade === d.id}
          className={`rounded-[inherit] font-bold tracking-wide transition-all ${compact ? "px-2 py-1 text-[10px]" : "px-3 py-2 text-xs sm:px-4 sm:text-sm"} ${decade === d.id ? "bg-primary text-primary-foreground glow-btn" : "text-muted-foreground hover:text-foreground"}`}>
          {d.label}
        </button>
      ))}
    </div>
  );
}

function Backdrop({ decade }: { decade: Decade }) {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {decade === "80" && (<>
        <div className="absolute inset-0 bg-linear-to-b from-background via-background to-neon-3/30" />
        <div className="retro-sun absolute left-1/2 top-[30%] size-72 -translate-x-1/2 rounded-full opacity-70 sm:size-96" />
        <div className="laser-grid" />
        <div className="absolute right-[8%] top-24 size-20 sm:size-28">
          <div className="disco-ball absolute inset-0 rounded-full" />
          <div className="disco-tiles absolute inset-0 rounded-full" />
        </div>
      </>)}
      {decade === "90" && (<>
        <div className="absolute inset-0 [background-image:radial-gradient(var(--neon-3)_1.5px,transparent_1.5px)] [background-size:28px_28px] opacity-40" />
        {[["top-[12%] left-[6%]", "size-16 rounded-full bg-neon-1", "0s"], ["top-[30%] right-[8%]", "size-20 rotate-12 bg-neon-2", "1s"],
          ["top-[65%] left-[12%]", "size-0 border-x-[30px] border-b-[52px] border-x-transparent border-b-neon-3", "2s"],
          ["top-[80%] right-[15%]", "h-6 w-28 bg-neon-1 [clip-path:polygon(0_50%,15%_0,30%_50%,45%_0,60%_50%,75%_0,90%_50%,100%_0,100%_100%,0_100%)]", "3s"],
          ["top-[48%] left-[45%]", "size-10 rounded-full border-4 border-neon-2", "1.5s"]].map(([pos, shape, delay]) => (
          <div key={pos} className={`absolute ${pos} float-shape`} style={{ animationDelay: delay }}><div className={shape} /></div>
        ))}
        <div className="crt absolute inset-0" />
      </>)}
      {decade === "2000" && (<>
        <div className="absolute inset-0 bg-linear-to-br from-primary/40 via-background to-neon-3/30" />
        <div className="absolute -left-40 top-20 size-[500px] rounded-full bg-neon-3/20 blur-3xl" />
        <div className="absolute -right-40 bottom-0 size-[500px] rounded-full bg-primary/30 blur-3xl" />
        {Array.from({ length: 14 }).map((_, i) => (
          <span key={i} className="bubble absolute bottom-[-60px] rounded-full border border-accent/60 bg-accent/10"
            style={{ left: `${(i * 37) % 100}%`, width: 16 + (i % 5) * 12, height: 16 + (i % 5) * 12, animationDuration: `${10 + (i % 6) * 3}s`, animationDelay: `${i * 1.3}s` }} />
        ))}
      </>)}
    </div>
  );
}

function Marquee() {
  const t = "SÁBADO 12 DE DICIEMBRE • CLUB ÁRABE SIERRA MAESTRA • MEJOR OUTFIT RETRO • VIBRA 80s 90s 2000s • ";
  return (
    <div className="overflow-hidden border-y-2 border-border bg-primary py-3 text-primary-foreground">
      <div className="marquee flex w-max whitespace-nowrap font-bold tracking-widest">
        {Array.from({ length: 6 }).map((_, i) => <span key={i} className="px-2">{t}</span>)}
      </div>
    </div>
  );
}

function SpinningMedia({ decade }: { decade: Decade }) {
  return (
    <div aria-hidden className="fixed bottom-4 right-4 z-40 hidden sm:block">
      {decade === "2000" ? (
        <div className="spin-slow size-16 rounded-full border border-accent/60 [background:conic-gradient(var(--neon-2),var(--neon-1),var(--neon-3),var(--neon-2))] shadow-lg">
          <div className="m-auto mt-[26px] size-3 rounded-full bg-background" />
        </div>
      ) : (
        <div className="panel flex h-14 w-24 items-center justify-around px-2">
          {[0, 1].map((i) => <Disc3 key={i} className="spin-slow size-7 text-neon-2" />)}
        </div>
      )}
    </div>
  );
}

function Title({ decade, children, className = "" }: { decade: Decade; children: ReactNode; className?: string }) {
  const style = decade === "2000" ? "chrome-text" : decade === "80" ? "neon-text" : "text-primary [text-shadow:4px_4px_0_var(--neon-3)]";
  return <h2 className={`font-display ${style} ${className}`}>{children}</h2>;
}

function Section({ id, children }: { id?: string; children: ReactNode }) {
  return <section id={id} className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20 sm:px-6">{children}</section>;
}

function onTilt(e: MouseEvent<HTMLDivElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
  e.currentTarget.style.transform = `perspective(900px) rotateY(${(x - 0.5) * 14}deg) rotateX(${(0.5 - y) * 14}deg)`;
  e.currentTarget.style.setProperty("--hx", `${x * 100}%`);
  e.currentTarget.style.setProperty("--hy", `${y * 100}%`);
}
const resetTilt = (e: MouseEvent<HTMLDivElement>) => { e.currentTarget.style.transform = ""; };

function Tickets({ decade }: { decade: Decade }) {
  const [qty, setQty] = useState(1);
  const [f, setF] = useState({ name: "", phone: "", decade: "", method: "pagomovil" as Reservation["method"],
    bank: "Banco de Venezuela (0102)", payPhone: "0414-9676682", idDoc: "15.623.446", reference: "" });
  const [errors, setErrors] = useState<string[]>([]);
  const up = (k: keyof typeof f) => (e: { target: { value: string } }) => setF({ ...f, [k]: e.target.value });
  const input = "w-full rounded-md border border-input bg-background/60 px-3 py-2.5 text-foreground outline-hidden focus:ring-2 focus:ring-ring";

  const submit = () => {
    const r: Reservation = { ...f, qty };
    const errs = validateReservation(r);
    setErrors(errs);
    if (errs.length === 0) window.open(whatsappUrl(r), "_blank", "noopener");
  };

  return (
    <Section id="entradas">
      <Title decade={decade} className="mb-10 text-center text-3xl sm:text-5xl">Entradas y Reserva</Title>
      <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
        <div onMouseMove={onTilt} onMouseLeave={resetTilt} className="holo panel perforated self-start overflow-hidden">
          <div className="border-b-2 border-dashed border-border p-6 sm:p-8">
            <p className="text-xs font-bold tracking-[0.3em] text-accent">PASE RETRO · ADMITE 1</p>
            <p className="font-display mt-3 text-2xl text-neon-1 sm:text-3xl">ENTRADA GENERAL</p>
            <p className="mt-4 text-6xl font-black">{TICKET_PRICE_EUR} €</p>
            <p className="mt-1 text-sm text-muted-foreground">por persona · o su equivalente en Bs a la tasa Euro oficial del día</p>
          </div>
          <div className="p-6 sm:p-8">
            <p className="mb-3 text-sm font-semibold">¿Cuántas entradas?</p>
            <div className="flex items-center gap-4">
              <button aria-label="Quitar entrada" onClick={() => setQty((q) => Math.max(1, q - 1))} className="glow-btn grid size-11 place-items-center rounded-full bg-secondary text-secondary-foreground"><Minus className="size-5" /></button>
              <span className="w-12 text-center text-4xl font-black" data-testid="qty">{qty}</span>
              <button aria-label="Agregar entrada" onClick={() => setQty((q) => Math.min(50, q + 1))} className="glow-btn grid size-11 place-items-center rounded-full bg-primary text-primary-foreground"><Plus className="size-5" /></button>
            </div>
            <p className="mt-6 text-sm text-muted-foreground">Total a pagar</p>
            <p className="text-4xl font-black text-neon-2" data-testid="total">{totalEur(qty)} €</p>
            <div aria-hidden className="mt-6 flex h-12 items-end gap-[3px]">
              {Array.from({ length: 48 }).map((_, i) => <span key={i} className="h-full bg-foreground" style={{ width: [1, 3, 2, 1, 4][i % 5] }} />)}
            </div>
            <p className="mt-1 font-mono text-[10px] tracking-[0.4em] text-muted-foreground">B2T-80-90-2000-1212</p>
          </div>
        </div>

        <form className="panel space-y-4 p-6 sm:p-8" onSubmit={(e) => { e.preventDefault(); submit(); }}>
          <label className="block space-y-1.5"><span className="text-sm font-semibold">Nombre y Apellido</span>
            <input className={input} value={f.name} onChange={up("name")} placeholder="Ej: María González" /></label>
          <label className="block space-y-1.5"><span className="text-sm font-semibold">Teléfono</span>
            <input className={input} value={f.phone} onChange={up("phone")} inputMode="tel" placeholder="0414-0000000" /></label>
          <fieldset><legend className="mb-1.5 text-sm font-semibold">Década con la que irás vestido</legend>
            <div className="grid grid-cols-3 gap-2">
              {["80s", "90s", "2000s"].map((d) => (
                <button type="button" key={d} onClick={() => setF({ ...f, decade: d })} aria-pressed={f.decade === d}
                  className={`rounded-md border py-2.5 font-bold transition ${f.decade === d ? "border-primary bg-primary text-primary-foreground" : "border-input hover:border-primary"}`}>{d}</button>
              ))}
            </div></fieldset>
          <fieldset><legend className="mb-1.5 text-sm font-semibold">Método de pago</legend>
            <div className="grid gap-2 sm:grid-cols-2">
              {([["pagomovil", "Pago Móvil en Bs (Tasa Euro BCV)"], ["efectivo", "Efectivo (€ / $)"]] as const).map(([v, l]) => (
                <button type="button" key={v} onClick={() => setF({ ...f, method: v })} aria-pressed={f.method === v}
                  className={`rounded-md border px-3 py-2.5 text-left text-sm font-semibold transition ${f.method === v ? "border-accent bg-accent text-accent-foreground" : "border-input hover:border-accent"}`}>{l}</button>
              ))}
            </div></fieldset>
          {f.method === "pagomovil" && (
            <div className="space-y-3 rounded-lg border-2 border-dashed border-accent p-4">
              <p className="text-sm font-bold text-accent">Datos para el Pago Móvil</p>
              <div className="grid gap-3 sm:grid-cols-3">
                <label className="space-y-1"><span className="text-xs">Banco</span><input className={input} value={f.bank} onChange={up("bank")} /></label>
                <label className="space-y-1"><span className="text-xs">Teléfono</span><input className={input} value={f.payPhone} onChange={up("payPhone")} /></label>
                <label className="space-y-1"><span className="text-xs">Cédula/RIF</span><input className={input} value={f.idDoc} onChange={up("idDoc")} /></label>
              </div>
              <label className="block space-y-1"><span className="text-xs font-semibold">Número de referencia</span>
                <input className={input} value={f.reference} onChange={up("reference")} placeholder="Últimos dígitos de la operación" /></label>
            </div>
          )}
          {errors.length > 0 && (
            <ul role="alert" className="space-y-1 rounded-md bg-destructive/15 p-3 text-sm text-destructive-foreground">
              {errors.map((e) => <li key={e}>• {e}</li>)}
            </ul>
          )}
          <button type="submit" className="glow-btn flex w-full items-center justify-center gap-2 rounded-md bg-primary py-4 text-base font-black text-primary-foreground">
            <Send className="size-5" /> Confirmar y Enviar por WhatsApp
          </button>
          <p className="text-center text-xs text-muted-foreground">Total: {totalEur(qty)} € · {qty} {qty === 1 ? "entrada" : "entradas"}</p>
        </form>
      </div>
    </Section>
  );
}

export function Landing() {
  const [decade, setDecade] = useState<Decade>("80");
  const heroTitle = decade === "2000" ? "chrome-text" : decade === "80" ? "neon-text flicker" : "text-primary [text-shadow:5px_5px_0_var(--neon-3)]";

  return (
    <div data-decade={decade} className="relative isolate min-h-screen overflow-x-hidden bg-background text-foreground">
      <Backdrop decade={decade} />
      <SpinningMedia decade={decade} />

      <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/70 backdrop-blur-md">
        <nav className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <a href="#inicio" className="font-display min-w-0 truncate text-xs text-neon-1 sm:text-sm">BACK TO THE 80's, 90's & 2000's</a>
          <div className="hidden items-center gap-6 text-sm font-semibold lg:flex">
            {[["#evento", "El Evento"], ["#atracciones", "Atracciones"], ["#entradas", "Entradas"], ["#preguntas", "Preguntas"]].map(([h, l]) => (
              <a key={h} href={h} className="whitespace-nowrap transition hover:text-neon-2">{l}</a>))}
          </div>
          <div className="hidden xl:block"><DecadeSwitch decade={decade} set={setDecade} compact /></div>
          <a href="#entradas" className="glow-btn shrink-0 rounded-full bg-primary px-4 py-2 text-xs font-black text-primary-foreground sm:text-sm">Comprar Entradas</a>
        </nav>
      </header>

      <section id="inicio" className="mx-auto flex min-h-screen max-w-6xl flex-col items-center justify-center px-4 pb-16 pt-28 text-center sm:px-6">
        <p className="panel px-4 py-2 text-xs font-bold tracking-[0.2em] text-accent sm:text-sm">SÁBADO 12 DE DICIEMBRE · DESDE LAS 8:00 P.M.</p>
        <h1 className={`font-display mt-8 text-4xl leading-tight sm:text-6xl lg:text-7xl ${heroTitle}`}>BACK TO THE<br />80's, 90's &amp; 2000's</h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground sm:text-xl">Música, ambiente y la mejor vibra retro en una sola noche. Elige tu década favorita y viaja en el tiempo.</p>
        <div className="mt-8"><DecadeSwitch decade={decade} set={setDecade} /></div>
        <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row">
          <a href="#entradas" className="glow-btn rounded-full bg-primary px-8 py-4 text-lg font-black text-primary-foreground">Conseguir mi Entrada</a>
          <span className="flex items-center gap-2 font-semibold"><MapPin className="size-5 animate-bounce text-neon-2" /> Club Árabe Sierra Maestra</span>
        </div>
      </section>

      <Marquee />

      <Section id="evento">
        <Title decade={decade} className="mb-10 text-center text-3xl sm:text-5xl">Detalles del Evento &amp; Dress Code</Title>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Calendar, t: "Fecha", d: "Sábado 12 de Diciembre" },
            { icon: Clock, t: "Hora", d: "Desde las 8:00 p.m. en adelante" },
            { icon: MapPin, t: "Lugar", d: "Club Árabe Sierra Maestra", map: true },
            { icon: Shirt, t: "Dress Code", d: "¡Tu década favorita! (80s, 90s o 2000s)" },
          ].map(({ icon: Icon, t, d, map }) => (
            <div key={t} onMouseMove={onTilt} onMouseLeave={resetTilt} className="holo panel p-6">
              <Icon className="size-10 text-neon-2 transition-transform duration-500 hover:rotate-12 hover:scale-110" />
              <p className="mt-4 text-xs font-bold tracking-[0.25em] text-neon-1">{t.toUpperCase()}</p>
              <p className="mt-2 text-lg font-bold">{d}</p>
              {map && <><p className="mt-2 text-sm text-muted-foreground">Club Árabe Sierra Maestra · Maracaibo, Zulia</p><a href={MAPS} target="_blank" rel="noreferrer" className="glow-btn mt-4 inline-block rounded-full bg-accent px-4 py-2 text-sm font-bold text-accent-foreground">Ver en Google Maps</a></>}
            </div>
          ))}
        </div>
      </Section>

      <Section id="atracciones">
        <Title decade={decade} className="mb-10 text-center text-3xl sm:text-5xl">¡Lo que te espera!</Title>
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { icon: Trophy, t: "Premio Sorpresa al Mejor Outfit", d: "¡Premiaremos al MEJOR OUTFIT / VESTUARIO RETRO de la noche! Lúcele tu mejor pinta de los 80, 90 o 2000.", a: "animate-bounce" },
            { icon: Sparkles, t: "Muchas Sorpresas", d: "Dinámicas, música icónica y momentos inolvidables durante toda la noche.", a: "animate-pulse" },
            { icon: ShieldCheck, t: "Ambiente Seguro y Familiar", d: "Disfruta con total tranquilidad en un espacio cómodo y seguro en el Club Árabe.", a: "spin-slow [animation-duration:8s]" },
          ].map(({ icon: Icon, t, d, a }) => (
            <div key={t} onMouseMove={onTilt} onMouseLeave={resetTilt} className="holo panel p-8 text-center">
              <div className="mx-auto grid size-20 place-items-center rounded-full bg-primary/20"><Icon className={`size-10 text-neon-1 ${a}`} /></div>
              <h3 className="mt-5 text-xl font-black">{t}</h3>
              <p className="mt-3 text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </Section>

      <Tickets decade={decade} />

      <Section id="preguntas">
        <Title decade={decade} className="mb-10 text-center text-3xl sm:text-5xl">Preguntas Frecuentes</Title>
        <Accordion type="single" collapsible className="panel mx-auto max-w-3xl px-6">
          {[
            ["¿Cómo se calcula el pago en bolívares?", "Se calcula al equivalente de 5 € por entrada según la tasa oficial del Euro del día."],
            ["¿Es obligatorio ir vestido de época?", "El Dress Code es tu década favorita de los 80, 90 o 2000; ¡además participas por el premio sorpresa al mejor outfit retro!"],
            ["¿El evento es apto para todo público?", "Sí, contamos con un ambiente seguro y familiar en el Club Árabe de Sierra Maestra."],
            ["¿A qué hora abre?", "Desde las 8:00 p.m. en adelante el sábado 12 de diciembre."],
          ].map(([q, a], i) => (
            <AccordionItem key={q} value={`q${i}`} className="border-border">
              <AccordionTrigger className="text-left text-base font-bold hover:text-neon-2">{q}</AccordionTrigger>
              <AccordionContent className="text-base text-muted-foreground">{a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Section>

      <footer className="border-t-2 border-border bg-background/80 px-4 py-12 text-center">
        <p className="font-display text-lg text-neon-1">BACK TO THE 80's, 90's & 2000's</p>
        <p className="mt-3 text-muted-foreground">Sábado 12 de Diciembre · Desde las 8:00 p.m. · Club Árabe Sierra Maestra</p>
        <a href="https://www.instagram.com/promoxv.cj?dmpr=MThpNTFicDJhbmd2dA==" target="_blank" rel="noreferrer" className="glow-btn mt-5 inline-flex items-center gap-2 rounded-full border border-border px-5 py-2 font-semibold"><Instagram className="size-5" /> Síguenos en Instagram</a>
        <p className="mt-6 text-xs text-muted-foreground">© 2026 Back to the 80's, 90's & 2000's. Todos los derechos reservados.</p>
      </footer>
    </div>
  );
}
