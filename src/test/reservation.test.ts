import { describe, expect, it } from "vitest";
import { totalEur, validateReservation, whatsappUrl } from "@/lib/reservation";

const base = { name: "Ana Pérez", phone: "04141234567", decade: "80s", method: "efectivo" as const, qty: 3 };
describe("reserva", () => {
  it("cobra 5 € por entrada", () => expect(totalEur(3)).toBe(15));
  it("exige referencia en Pago Móvil", () => {
    expect(validateReservation({ ...base, method: "pagomovil" })).toContain("Coloca el número de referencia del Pago Móvil");
    expect(validateReservation(base)).toEqual([]);
  });
  it("envía al WhatsApp del evento", () => expect(whatsappUrl(base)).toContain("wa.me/584146516259"));
});
