import { readFile } from "node:fs/promises";
import path from "node:path";
import type { Request, Response } from "express";

type User = {
  _id: string;
  name: string;
  about: string;
  avatar: string;
};



export const getUsers= async (req:Request, res:Response) => {
  const usersPath = path.join(import.meta.dirname, "../../data/users.json");
  const data = await readFile(usersPath, "utf8");
  res.json(JSON.parse(data));
};

export const getUserById = async (req:Request, res:Response) => {
  const { id } = req.params;
  const usersPath = path.join(import.meta.dirname, "../../data/users.json");

  const data = await readFile(usersPath, "utf8");
  const users : User[] = JSON.parse(data);

  const user = users.find( (u) => u._id === id );

  if (!user) {

    res.status(404).json({message: "ID de usuario no encontrado"});
    return;
  }

  res.json(user);

}
