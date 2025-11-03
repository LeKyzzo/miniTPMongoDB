import { Request, Response } from 'express';
import { CarService } from '../services/CarService';

const service = new CarService();

export class CarController {
  static async create(req: Request, res: Response) {
    try {
      const created = await service.create(req.body);
      return res.status(201).json(created);
    } catch (err) {
      console.error(err);
      return res.status(400).json({ message: 'Création échouée', error: (err as Error).message });
    }
  }

  static async getById(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const item = await service.findById(id);
      if (!item) return res.status(404).json({ message: 'Introuvable' });
      return res.json(item);
    } catch (err) {
      console.error(err);
      return res.status(400).json({ message: 'Requête invalide', error: (err as Error).message });
    }
  }

  static async list(req: Request, res: Response) {
    try {
      const page = req.query.page ? parseInt(String(req.query.page), 10) : 1;
      const limit = req.query.limit ? parseInt(String(req.query.limit), 10) : 10;
      const result = await service.list({ page, limit });
      return res.json(result);
    } catch (err) {
      console.error(err);
      return res.status(400).json({ message: 'Requête invalide', error: (err as Error).message });
    }
  }

  static async search(req: Request, res: Response) {
    try {
      const keyword = String(req.query.keyword || '').trim();
      if (!keyword) return res.status(400).json({ message: 'Paramètre "keyword" requis' });

      const fuelType = req.query.fuelType ? String(req.query.fuelType) : undefined;
      const maxYear = req.query.maxYear ? parseInt(String(req.query.maxYear), 10) : undefined;
      const transmission = req.query.transmission ? String(req.query.transmission) : undefined;
      const tag = req.query.tag ? String(req.query.tag) : undefined;

      const items = await service.search({ keyword, fuelType, maxYear, transmission, tag });
      return res.json({ items, count: items.length });
    } catch (err) {
      console.error(err);
      return res.status(400).json({ message: 'Requête invalide', error: (err as Error).message });
    }
  }
}
