import { db } from "@/db";
import { notes } from "@/db/schema";

export const createNote = async (title: string, content: string) => {
  if (!title || !content) throw new Error("Title and content are required");
  return await db.insert(notes).values({ title, content });
};
