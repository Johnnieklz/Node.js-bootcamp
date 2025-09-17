const mongoose = require("mongoose");

const connectToDatabase = async () => {
  try {
    console.log("DEBUG ENV carregado (connect.js):");
    console.log("MONGODB_USERNAME =", process.env.MONGODB_USERNAME);
    console.log("MONGODB_PASSWORD =", process.env.MONGODB_PASSWORD ? "****" : "NÃO CARREGADO");
    console.log("MONGODB_DATABASE =", process.env.MONGODB_DATABASE);

    await mongoose.connect(
      `mongodb+srv://${process.env.MONGODB_USERNAME}:${process.env.MONGODB_PASSWORD}@cluster0.fazwmfk.mongodb.net/${process.env.MONGODB_DATABASE}?retryWrites=true&w=majority&appName=Cluster0`
    );
    console.log("✅ Conectado ao banco de dados com sucesso!");
  } catch (error) {
    console.error("❌ Erro ao conectar ao banco de dados:", error.message);
  }
};

module.exports = connectToDatabase;
