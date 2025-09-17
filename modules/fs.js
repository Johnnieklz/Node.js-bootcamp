const { error } = require("console");
const fs = require("fs");
const path = require("path");


// Criar uma pasta
fs.mkdir(path.join(__dirname, "/test"), (error) => {
  if (error) {
    return console.log("Erro ao criar a pasta", error);
  }

    console.log("Pasta criada com sucesso!");
 });

// Criar um arquivo

fs.writeFile(path.join(__dirname, "/test", "test.txt"), "Hello World", (error) => {
  if (error) {
    return console.log('Erro: ', error);
  }
    console.log('Arquivo criado com sucesso!');
});

// Adicionar mais conteudo ao arquivo
fs.appendFile(
  path.join(__dirname, "/test", "test.txt"),
  " Olá mundos ao quadrado",
  (error) => {
    if (error) {
      return console.log("Erro: ", error);
    }
    console.log("Arquivo alterado com sucesso!");
  }
);

// Ler o arquivo
fs.readFile(
  path.join(__dirname, "/test", "test.txt"),
  "utf-8",
  (error, data) => {
    if (error) {
      return console.log("Erro: ", error);
    }
    console.log(data);
  }
);





