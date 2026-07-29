 const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connecté via mongoose');
  } catch (error) {
    console.error('Erreur de connexion MongoDB :', error);
    process.exit(1);
  }
};

mongoose.connection.on('connected', () => {
  console.log('Connexion MongoDB réussie');
});

mongoose.connection.on('error', (error) => {
  console.error('Erreur MongoDB détectée :', error);
});

module.exports = connectDB;
 
