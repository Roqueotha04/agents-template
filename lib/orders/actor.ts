import type { ActorType } from "@/lib/db/schema";

export interface Actor {
  type: ActorType;
  name: string;
}
