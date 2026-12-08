import { Router } from "express";
import { getCards, createCard, deleteCard, likeCard, dislikeCard } from  "../controllers/cards.js";

const router = Router();

router.get("/", getCards)

router.post("/", createCard)

router.put("/:id/likes", likeCard);

router.delete("/:id/likes", dislikeCard);

router.delete("/:id", deleteCard);

export default router;
