import type { StockCheckLine } from "@/lib/products/stock";
import { MAX_UNITS_PER_CHATBOT_ORDER } from "@/lib/orders/order-limits";

function isLineFulfillable(check: StockCheckLine): boolean {
  return check.isAvailable && !check.exceedsLineLimit;
}

function totalRequestedUnits(checks: readonly StockCheckLine[]): number {
  return checks.reduce((total, check) => total + check.requested, 0);
}

function exceedsChatbotOrderLimit(checks: readonly StockCheckLine[]): boolean {
  return totalRequestedUnits(checks) > MAX_UNITS_PER_CHATBOT_ORDER;
}

function offerableUnits(check: StockCheckLine): number {
  return Math.min(check.available, MAX_UNITS_PER_CHATBOT_ORDER);
}

export function hasStockProblems(checks: readonly StockCheckLine[]): boolean {
  return exceedsChatbotOrderLimit(checks) || checks.some((check) => !isLineFulfillable(check));
}

export function describeStockChecks(checks: readonly StockCheckLine[]) {
  const exceedsChatLimit = exceedsChatbotOrderLimit(checks);
  return {
    lineas: checks.map((check) =>
      isLineFulfillable(check)
        ? { producto: check.productName, pedido: check.requested, alcanza: true }
        : {
            producto: check.productName,
            pedido: check.requested,
            alcanza: false,
            se_puede_ofrecer_hasta: offerableUnits(check),
          },
    ),
    maximo_unidades_por_pedido_por_chat: MAX_UNITS_PER_CHATBOT_ORDER,
    supera_maximo_por_chat: exceedsChatLimit,
    derivar_al_equipo_comercial: exceedsChatLimit,
  };
}
