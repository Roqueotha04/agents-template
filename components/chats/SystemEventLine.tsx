import Link from "next/link";
import type { ConversationMessage } from "@/lib/db/schema";
import { formatMessageTime } from "./message-time";

export function SystemEventLine({ message }: { message: ConversationMessage }) {
  return (
    <>
      <span>{message.body}</span>
      {message.orderId && (
        <>
          {" · "}
          <Link href={`/pedidos/${message.orderId}`} className="font-medium text-sky hover:underline">
            Ver pedido
          </Link>
        </>
      )}
      <span className="font-mono"> · {formatMessageTime(message.createdAt)}</span>
    </>
  );
}
