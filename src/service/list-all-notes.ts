import { db } from "@/db";
import { notes } from "@/db/schema";

export const allNotes = async () => {
  return await db.select().from(notes);
};
