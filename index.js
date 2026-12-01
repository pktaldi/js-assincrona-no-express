import express from "express";

const app = express();
const PORT = 3000;

/* EX 1.1 */
function saudacaoAssincrona(nome) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(`Olá, ${nome}! Bem-vindo ao Mensageiro Local.`);
    }, 2000);
  });
}

/* EX 1.2 */
const obterMensagemPorId = (id) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (id <= 0) {
        return reject(new Error("ID inválido. O ID deve ser maior que zero."));
      }
      resolve({
        id: id,
        texto: "Mensagem do laboratório",
      });
    }, 1000);
  });
};

/* EX 2.1 */
app.get("/saudacao-then", (req, res) => {
  saudacaoAssincrona("Pedro")
    .then((mensagem) => {
      res.send(mensagem);
    })
    .catch((error) => {
      res.status(500).json({ error: error.message });
    });
});

/* EX 2.2 */
app.get("/mensagem-invalida-then", (req, res) => {
  obterMensagemPorId(-5)
    .then((msg) => {
      res.json(msg);
    })
    .catch((error) => {
      res.status(500).json({ error: error.message });
    });
});

/* EX 3.1 */
app.get("/saudacao-async", async (req, res) => {
  try {
    const mensagem = await saudacaoAssincrona("Aluno do Futuro");
    res.send(mensagem);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/* EX 3.2 */
app.get("/mensagem-erro-async", async (req, res) => {
  try {
    const msg = await obterMensagemPorId(-10);
    res.json(msg);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});