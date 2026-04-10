import { db } from "@/db";
import { notes } from "@/db/schema";
import { eq } from "drizzle-orm";

export const listNoteById = async (id: string) => {
  return await db.select().from(notes).where(eq(notes.id, id));
};
