import { readFile } from "node:fs/promises";
import path from "node:path";
import type { Request, Response } from "express";

export const getCards= async (req:Request, res:Response) =>{
  const cardPath = path.join(import.meta.dirname, "../../data/cards.json");
  const data = await readFile(cardPath, "utf8");
  res.json(JSON.parse(data));
};
