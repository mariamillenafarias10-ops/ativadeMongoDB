import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cors from "cors";
import consultaIngredientes from "./consultaIngredientes.js";

dotenv.config();

const app = express(); 
app.use(cors());       
app.use(express.json());

const PORT = 3000;

const connectDB = async () => {
  try {
   

    await mongoose.connect(process.env.MONGO_URI);
    console.log("Conectado ao MongoDB");
  } catch (error) {
    console.log("Deu erro ao conectar ao MongoDB", error);
  }
};

connectDB();

app.post("/ingredientes", async (req, res) => {
  try {
    const novoIngredientes = await consultaIngredientes.create(req.body);
    res.json(novoIngredientes);
  } catch (error) {
    console.log("Erro ao criar ingrediente:", error);
    res.status(500).json({ error: error.message });
  }
});

app.get("/ingredientes", async (req, res) => {
  try {
    const dados = await consultaIngredientes.find();
    res.json(dados);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete("/ingredientes/:id", async (req, res) => {
  try {
    await consultaIngredientes.findByIdAndDelete(req.params.id);
    res.json({ mensagem: "Deletado com sucesso" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});



app.put("/ingredientes/:id", async (req, res) => {
  try {
   const item = await consultaIngredientes.findByIdAndUpdate(
  req.params.id,
  req.body,
  { new: true }
);
  if (!item) {
      return res.status(404).json({ error: "Não encontrado" });
    }

    Object.assign(item, req.body);

    await item.save();

    res.json(item);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});



app.listen(PORT, () =>
  console.log("O servidor está rodando na porta " + PORT)
);
