const express = require('express');
const app = express();
app.use(express.json());

const VERIFY_TOKEN = "mi_token_secreto_123";

app.get('/webhook', (req, res) => {
  const mode = req.query['hub.mode'];
  const token = req.query['hub.verify_token'];
  const challenge = req.query['hub.challenge'];

  if (mode === 'subscribe' && token === VERIFY_TOKEN) {
    console.log('Webhook verificado!');
    res.status(200).send(challenge);
  } else {
    res.sendStatus(403);
  }
});

app.post('/webhook', (req, res) => {
  const body = req.body;

  if (body.object === 'whatsapp_business_account') {
    const mensaje = body.entry?.[0]?.changes?.[0]?.value?.messages?.[0];
    if (mensaje) {
      console.log('Mensaje recibido:', mensaje.text?.body);
    }
  }

  res.sendStatus(200);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('Servidor corriendo en puerto', PORT));