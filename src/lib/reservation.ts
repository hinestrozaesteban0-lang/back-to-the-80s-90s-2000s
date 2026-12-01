export const TICKET_PRICE_EUR = 5;
export const WHATSAPP_NUMBER = "584146516259";

export type Reservation = {
  name: string; phone: string; decade: string; method: "pagomovil" | "efectivo";
  qty: number; bank?: string; payPhone?: string; idDoc?: string; reference?: string;
};

export const totalEur = (qty: number) => Math.max(1, Math.floor(qty)) * TICKET_PRICE_EUR;

export function validateReservation(r: Reservation): string[] {
  const e: string[] = [];
  if (r.name.trim().split(/\s+/).length < 2) e.push("Escribe tu nombre y apellido");
  if (r.phone.replace(/\D/g, "").length < 10) e.push("Coloca un teléfono válido");
  if (!r.decade) e.push("Elige tu década");
  if (r.method === "pagomovil" && !r.reference?.trim()) e.push("Coloca el número de referencia del Pago Móvil");
  return e;
}

export function buildWhatsAppMessage(r: Reservation): string {
  const lines = [
    "🎉 *RESERVA - BACK TO THE 80's, 90's & 2000's*",
    "📅 Sábado 12 de Diciembre · 8:00 p.m. · Club Árabe (Sierra Maestra)",
    "",
    `👤 Nombre: ${r.name.trim()}`,
    `📱 Teléfono: ${r.phone.trim()}`,
    `🕺 Década: ${r.decade}`,
    `🎟️ Entradas: ${r.qty}`,
    `💶 Total: ${totalEur(r.qty)} €`,
    `💳 Método: ${r.method === "pagomovil" ? "Pago Móvil en Bs (Tasa Euro BCV)" : "Efectivo (€ / $)"}`,
  ];
  if (r.method === "pagomovil") {
    lines.push(`🏦 Pago a: ${r.bank ?? ""} · ${r.payPhone ?? ""} · ${r.idDoc ?? ""}`, `🔢 Referencia: ${r.reference?.trim()}`);
  }
  return lines.join("\n");
}

export const whatsappUrl = (r: Reservation) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(buildWhatsAppMessage(r))}`;
