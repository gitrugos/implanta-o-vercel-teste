const express = require('express');
const cors = require('cors');
const path = require('path');
const supabase = require('./database');

const app = express();
app.use(cors());
app.use(express.json());

app.use(express.static(path.join(__dirname, 'public')));

app.post('/pacientes', async (req, res) => {
  const { nome, celular, email } = req.body;

  if (!nome || !celular || !email) {
    return res.status(400).json({ error: 'nome, celular e email são obrigatórios' });
  }

  const { data, error } = await supabase
    .from('pacientes')
    .insert([{ nome, celular, email }]);

  if (error) {
    return res.status(500).json({ error: error.message || 'Erro ao inserir paciente' });
  }

  return res.status(201).json({ data });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
