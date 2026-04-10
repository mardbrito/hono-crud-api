import { allNotes } from "@/service/list-all-notes";
import type { Context } from "hono";

export const handleAllNotes = async (c: Context) => {
  const notes = await allNotes();

  return c.json({ status: 200, data: notes });
};
