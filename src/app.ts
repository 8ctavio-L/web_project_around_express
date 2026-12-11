import express from "express";
import mongoose from "mongoose";
import { errorHandler } from "./middleware/error-handler.js";
import router from "./routes/index.js";

mongoose.connect("mongodb://127.0.0.1:27017/aroundb");

const app = express();
const PORT = 3000;

app.use(express.json());


app.use((req, res, next)=>{
  req.user = {
    _id:"6b17583881148bde6443fe91"
  };
  next();
});

app.use(router);


app.use((req, res) => {
  res.status(404).json({ message: "Recurso solicitado no encontrado" });
});


app.use(errorHandler);

app.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
