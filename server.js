require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGODB_URI, { useNewUrlParser: true, useUnifiedTopology: true });
    console.log('Connecté à MongoDB !');
  } catch (err) {
    console.error('Erreur de connexion :', err);
    process.exit(1);
  }
}

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const postsRouter = express.Router();
postsRouter.get('/', (req, res) => res.json({ message: 'Liste des posts' }));
postsRouter.post('/', (req, res) => res.status(201).json({ message: 'Post créé', data: req.body }));
app.use('/post', postsRouter);

app.get('/', (req, res) => {
  res.send('Alhamdullilah Le serveur fonctionne avec succès !');
});

const port = process.env.PORT || 5000;

// démarrage: d'abord connexion DB, puis serveur
connectDB().then(() => {
  app.listen(port, () => {
    console.log(`Serveur Express en cours d'exécution sur le port ${port}`);
  });
});