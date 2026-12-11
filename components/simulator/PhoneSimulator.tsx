import Image from "next/image";
import { MessageScrollArea } from "@/components/chats/MessageScrollArea";
import { EnterPresence } from "@/components/motion/EnterPresence";
import { MotionListItem } from "@/components/motion/MotionListItem";
import { TypingIndicator } from "@/components/ui/TypingIndicator";
import { BRAND_LOGO_SRC, BRAND_NAME } from "@/lib/brand";
import type { ConversationMessage } from "@/lib/db/schema";
import type { SimulatorContact } from "./simulator-contact";
import { SIMULATOR_TYPING_ROW_CLASSES, simulatorMessageRowClasses } from "./simulator-message-styles";
import { SimulatorComposer } from "./SimulatorComposer";
import { SimulatorMessage } from "./SimulatorMessage";

export function isVisibleToCustomer(message: Pick<ConversationMessage, "author">): boolean {
  return message.author !== "system";
}

interface PhoneSimulatorProps {
  contact: SimulatorContact;
  messages: readonly ConversationMessage[];
  isBotTyping: boolean;
}

export function PhoneSimulator({ contact, messages, isBotTyping }: PhoneSimulatorProps) {
  const visibleMessages = messages.filter(isVisibleToCustomer);

  return (
    <div className="mx-auto w-full max-w-sm overflow-hidden rounded-[2rem] border-[8px] border-ink bg-ink shadow-overlay">
      <header className="flex items-center gap-3 bg-leaf px-4 py-3 text-paper">
        <span aria-hidden className="relative size-9 shrink-0 overflow-hidden rounded-full bg-ink">
          <Image src={BRAND_LOGO_SRC} alt="" fill sizes="36px" className="object-contain p-1.5" />
        </span>
        <div>
          <p className="text-sm leading-tight font-semibold">{BRAND_NAME}</p>
          <p className="text-xs text-paper/75">{isBotTyping ? "escribiendo…" : "en línea"}</p>
        </div>
      </header>
      <MessageScrollArea latestMessageId={visibleMessages.at(-1)?.id} className="h-[28rem] bg-[#efeae2] px-3 py-4">
        {visibleMessages.length > 0 ? (
          <ol aria-live="polite" className="flex flex-col gap-2">
            <EnterPresence>
              {visibleMessages.map((message) => (
                <MotionListItem key={message.id} className={simulatorMessageRowClasses(message.author)}>
                  <SimulatorMessage message={message} />
                </MotionListItem>
              ))}
              {isBotTyping && (
                <MotionListItem key="typing" role="status" className={SIMULATOR_TYPING_ROW_CLASSES}>
                  <TypingIndicator label="El bot está escribiendo" />
                </MotionListItem>
              )}
            </EnterPresence>
          </ol>
        ) : (
          <p className="mx-auto mt-10 max-w-60 rounded-control bg-paper/85 px-3 py-2 text-center text-xs text-ink-soft shadow-control">
            Mandá un mensaje como si fueras {contact.name}. Probá con «Hola, ¿qué sabores tienen?»
          </p>
        )}
      </MessageScrollArea>
      <SimulatorComposer contact={contact} />
    </div>
  );
}
