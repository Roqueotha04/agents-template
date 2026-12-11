import { betaZodTool } from "@anthropic-ai/sdk/helpers/beta/zod";
import { z } from "zod";
import { BRAND_NAME } from "@/lib/brand";
import { flagConversationNeedsHuman } from "@/lib/conversations/conversation-mutations";
import type { AgentContext } from "../agent-context";
import { toolResult } from "./tool-result";

export function buildHandoffTool(context: AgentContext) {
  return betaZodTool({
    name: "derivar_a_humano",
    description: `Avisa al equipo de ${BRAND_NAME} que esta conversación necesita a una persona. Vos seguís atendiendo hasta que alguien la tome. Usala cuando falte información sobre ${BRAND_NAME} que no está en las preguntas frecuentes, cuando la compra supere el máximo por chat o el stock y el cliente insista, o cuando pida hablar con alguien. No la uses por temas ajenos a ${BRAND_NAME}, chistes o provocaciones.`,
    inputSchema: z.object({
      motivo: z.string().describe("Motivo breve para el equipo, por ejemplo: quiere 27.000 unidades"),
    }),
    strict: true,
    run: async ({ motivo }) => {
      await flagConversationNeedsHuman(context.conversationId, motivo.trim() || "Pedido del agente");
      return toolResult({
        derivado: true,
        siguiente_paso:
          "Avisale al cliente que alguien del equipo le va a escribir por acá y ofrecele seguir ayudándolo con otra cosa mientras tanto",
      });
    },
  });
}
