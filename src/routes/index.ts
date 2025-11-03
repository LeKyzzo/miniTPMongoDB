import { Router } from 'express';
import { CarController } from '../controllers/CarController';

const router = Router();

// CRUD minimal
router.post('/items', CarController.create);
router.get('/items/:id', CarController.getById);
router.get('/items', CarController.list);

// Recherche
router.get('/search', CarController.search);

export default router;
