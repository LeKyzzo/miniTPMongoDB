import mongoose from 'mongoose';

export async function connectDB(uri: string) {
  if (!uri) {
    throw new Error('MONGODB_URI est manquant. Définissez-le dans vos variables d\'environnement.');
  }

  mongoose.set('strictQuery', true);

  await mongoose.connect(uri, {
    autoIndex: true,
  });

  const db = mongoose.connection;
  db.on('error', (err: unknown) => {
    console.error('Erreur de connexion MongoDB:', err);
  });
  db.once('open', () => {
    console.log('Connecté à MongoDB');
  });

  return db;
}
