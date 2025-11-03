import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import path from 'path';
import router from './routes';
import { connectDB } from './config/db';

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (_req, res) =>
  res.json({
    name: 'miniTPMongoDB API',
    status: 'ok',
    endpoints: {
      create: 'POST /items',
      getById: 'GET /items/:id',
      list: 'GET /items?page=&limit=',
      search: 'GET /search?keyword=&fuelType=&maxYear=&transmission=&tag=',
      health: 'GET /health',
    },
  })
);

app.get('/health', (_req, res) => res.json({ status: 'ok' }));
// UI statique de test sous /ui
app.use('/ui', express.static(path.join(__dirname, '..', 'public')));
app.use('/', router);

const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/miniTPMongoDB';

connectDB(MONGODB_URI)
  .then(() => {
    app.listen(PORT, () => {
      console.log(`API démarrée sur http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Impossible de démarrer le serveur:', err);
    process.exit(1);
  });
