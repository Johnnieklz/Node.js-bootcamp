require("dotenv").config();
const mongoose = require("mongoose");

// Debug para verificar se o .env foi carregado
console.log("DEBUG ENV carregado:");
console.log("MONGODB_USERNAME =", process.env.MONGODB_USERNAME);
console.log("MONGODB_PASSWORD =", process.env.MONGODB_PASSWORD ? "****" : "NÃO CARREGADO");
console.log("MONGODB_DATABASE =", process.env.MONGODB_DATABASE);

(async () => {
  try {
    const uri = `mongodb+srv://${process.env.MONGODB_USERNAME}:${process.env.MONGODB_PASSWORD}@cluster0.fazwmfk.mongodb.net/${process.env.MONGODB_DATABASE}?retryWrites=true&w=majority&appName=Cluster0`;
    console.log("Tentando conectar em:", uri.replace(process.env.MONGODB_PASSWORD, "****"));

    await mongoose.connect(uri);
    console.log("✅ Conexão bem-sucedida!");
    process.exit(0);
  } catch (err) {
    console.error("❌ Falha na conexão:", err);
    process.exit(1);
  }
})();
