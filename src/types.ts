import type { InferSelectModel, InferInsertModel } from "drizzle-orm";
import type { notes } from "@/db/schema";

export type Note = InferSelectModel<typeof notes>;
export type NewNote = InferInsertModel<typeof notes>;
