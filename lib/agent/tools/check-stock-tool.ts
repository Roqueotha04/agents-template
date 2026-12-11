import { betaZodTool } from "@anthropic-ai/sdk/helpers/beta/zod";
import { z } from "zod";
import { checkStockAvailability } from "@/lib/products/stock";
import { requestedLinesSchema, resolveRequestedLines } from "../requested-lines";
import { describeStockChecks } from "../stock-report";
import { toolProblem, toolResult } from "./tool-result";

export function buildCheckStockTool() {
  return betaZodTool({
    name: "consultar_stock",
    description:
      "Verifica si se pueden vender las cantidades que pide el cliente. Si una línea no alcanza, ofrecé como mucho se_puede_ofrecer_hasta. Si derivar_al_equipo_comercial es true, explicá que las compras grandes las arma el equipo comercial y usá derivar_a_humano.",
    inputSchema: z.object({ lineas: requestedLinesSchema }),
    strict: true,
    run: async ({ lineas }) => {
      const { lines, problems } = await resolveRequestedLines(lineas);
      if (problems.length > 0) return toolProblem(problems.join(". "));
      const checks = await checkStockAvailability(lines);
      return toolResult(describeStockChecks(checks));
    },
  });
}
