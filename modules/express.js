const express = require("express");
const UserModel = require("../src/models/user.model");
const app = express();

app.use(express.json());

// EJS como template engine
app.set('view engine', 'ejs');
app.set('views', 'src/views');

// Middleware de log

app.use((req, res, next) => {
  console.log(`Request Type: ${req.method}`);
  console.log(`Content Type: ${req.headers["content-type"]}`);
  console.log(`Request Date: ${new Date()}`);
  next();
});

app.get('/views/users', async (req, res) =>{
  const users = await UserModel.find({});
  res.render('index', {users});

});


// Rota de boas-vindas (GET)

app.get("/home", (req, res) => {
  res.contentType("application/html");
  res.status(200).send("Welcome to the Home Page!");
});

// Listar todos os usuários (GET)

app.get("/users", async (req, res) => {
  try {
    const users = await UserModel.find({});

    res.status(200).json(users);
  } catch (error) {
    res.status(500).send(error.message);
  }
});

// Buscar um usuário pelo ID (GET)

app.get("/users/:id", async (req, res) => {
  try {
    const id = req.params.id;

    const users = await UserModel.findById(id);

    res.status(200).json(users);
  } catch (error) {
    res.status(500).send(error.message);
  }
});

// Criar um usuário (POST)

app.post("/users", async (req, res) => {
  try {
    const user = await UserModel.create(req.body);

    res.status(201).json(user);
  } catch (error) {
    res.status(500).send(error.message);
  }
});

// Atualizar um usuário (PUT, PATCH)

app.patch("/users/:id", async (req, res) => {
  try {
    const id = req.params.id;

    const user = await UserModel.findByIdAndUpdate(id, req.body, { new: true });

    res.status(200).json(user);
  } catch (error) {
    res.status(500).send(error.message);
  }
});

// Deletar um usuário

app.delete("/users/:id", async (req, res) =>{
  try {
    const id = req.params.id;
    const user = await UserModel.findByIdAndDelete(id);

    res.status(200).json(user);
  } catch (error) {
    res.status(500).send(error.message);
  }
});

// Iniciar o servidor
const port = 8080;


app.listen(port, () =>
  console.log(`Server rodando com express na porta ${port}`)
);
