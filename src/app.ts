import express from "express";
import usersRouter from "./routes/users.js";
import cardsRouter from "./routes/cards.js";

const app = express();
const PORT = 3000;


app.use("/users",usersRouter);

app.use("/cards",cardsRouter);

app.use((req, res) => {
  res.status(404).json({ message: "Recurso solicitado no encontrado" });
});

app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
