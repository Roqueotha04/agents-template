interface ConversationContact {
  customerName?: string | null;
  contactName: string | null;
  contactPhone: string;
}

export function conversationDisplayName({ customerName, contactName, contactPhone }: ConversationContact): string {
  return customerName ?? contactName ?? contactPhone;
}

export function conversationInitial(displayName: string): string {
  return displayName.match(/\p{L}|\d/u)?.[0]?.toUpperCase() ?? "?";
}
