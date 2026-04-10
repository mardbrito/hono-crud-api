import { db } from "@/db";
import { notes } from "@/db/schema";
import { eq } from "drizzle-orm";

export const deleteNote = async (id: string) => {
  const note = await db.select().from(notes).where(eq(notes.id, id));

  if (!note) throw new Error("Note not found");

  await db.delete(notes).where(eq(notes.id, id));

  return note;
};
