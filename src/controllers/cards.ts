import type { Request, Response } from "express";
import Card from "../models/card.js";


type CardDocument = InstanceType<typeof Card>




//GET
export const getCards = async (req:Request, res:Response) =>{
  const cards = await Card.find({});
  const userId = req.user?._id;

  const cardsWithIsLiked = cards.map((card) => ({
    ...card.toObject(),
    isLiked: card.likes.some((id) => id.toString() === userId),
   }));

   res.send(cardsWithIsLiked);


};

//POST

export const createCard = async (req:Request, res:Response) =>{
  const {name, link} = req.body;

  const card = await Card.create({
    name,
    link,
    owner: req.user?._id
  });

  res.status(201).send({ ...card.toObject(), isLiked: false });
};

//DELETE

export const deleteCard = async (req: Request, res: Response) => {
  const card = await Card.findByIdAndDelete(req.params.id);

  if (!card) {
    throw Object.assign(new Error("Tarjeta no encontrada"), {
      statusCode: 404,
    });
  }

  const userId = req.user?._id;

  res.send({
    ...card.toObject(),
    isLiked: card.likes.some((id) => id.toString() === userId),
  });
};

// PUT Like

export const likeCard = async (req: Request, res: Response) =>{
  const card = await Card.findByIdAndUpdate(
    req.params.id,
    {$addToSet:{likes:req.user?._id}},
    {new:true},
  );

  if (!card){
    throw Object.assign(new Error("La tarjeta no fue encontrada"), {statusCode:404})
  }



  const userId = req.user?._id;

  res.send({
    ...card.toObject(),
    isLiked: card.likes.some((id)=> id.toString() === userId)
  })

};

// DELETE Dislike

export const dislikeCard = async (req: Request, res: Response) =>{
  const card = await Card.findByIdAndUpdate(
    req.params.id,
    {$pull:{likes:req.user?._id}},
    {new: true },
  );
   if (!card){
    throw Object.assign(new Error("La tarjeta no fue encontrada"), {statusCode:404})
  }

  const userId = req.user?._id;

res.send({
  ...card.toObject(),
  isLiked: card.likes.some((id) => id.toString() === userId),
});


}
