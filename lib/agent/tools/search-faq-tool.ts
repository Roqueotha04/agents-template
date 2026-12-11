import { betaZodTool } from "@anthropic-ai/sdk/helpers/beta/zod";
import { z } from "zod";
import { BRAND_NAME } from "@/lib/brand";
import { searchFaq } from "@/lib/faq/faq-search";
import { toolResult } from "./tool-result";

export function buildSearchFaqTool() {
  return betaZodTool({
    name: "buscar_faq",
    description: `Busca en las preguntas frecuentes de ${BRAND_NAME} (envíos, pagos, producto, mayoristas, horarios, etc.). Usala antes de responder cualquier consulta general.`,
    inputSchema: z.object({
      consulta: z.string().describe("La pregunta del cliente en pocas palabras"),
    }),
    strict: true,
    run: async ({ consulta }) => {
      const results = await searchFaq(consulta);
      return toolResult({
        resultados: results.map((result) => ({ pregunta: result.question, respuesta: result.answer })),
        sin_resultados: results.length === 0,
      });
    },
  });
}
