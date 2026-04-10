import { db } from "@/db";
import { notes } from "@/db/schema";
import { eq } from "drizzle-orm";

export const updateNote = async (
  id: string,
  title: string,
  content: string,
) => {
  const note = await db.select().from(notes).where(eq(notes.id, id));

  if (!note) throw new Error("Note not found");
  await db.update(notes).set({ title, content });

  return note;
};
