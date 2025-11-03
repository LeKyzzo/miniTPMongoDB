import { FilterQuery } from 'mongoose';
import { ICar, ICarDocument, Car } from '../models/Car';

export interface ListParams {
  page?: number;
  limit?: number;
}

export interface SearchFilters {
  keyword: string;
  fuelType?: string;
  maxYear?: number;
  transmission?: string;
  tag?: string;
}

export class CarService {
  async create(data: ICar): Promise<ICarDocument> {
    const car = new Car(data);
    return car.save();
  }

  async findById(id: string): Promise<ICarDocument | null> {
    return Car.findById(id).exec();
  }

  async list({ page = 1, limit = 10 }: ListParams = {}) {
    const skip = (page - 1) * limit;
    const [items, total] = await Promise.all([
      Car.find().sort({ createdAt: -1 }).skip(skip).limit(limit).exec(),
      Car.countDocuments().exec(),
    ]);
    return { items, total, page, limit };
  }

  async search({ keyword, fuelType, maxYear, transmission, tag }: SearchFilters): Promise<ICarDocument[]> {
    const regex = new RegExp(keyword, 'i');

    const query: FilterQuery<ICarDocument> = {
      $or: [{ make: { $regex: regex } }, { model: { $regex: regex } }, { description: { $regex: regex } }],
    };

    if (fuelType) {
      (query as any).fuelType = fuelType;
    }
    if (typeof maxYear === 'number') {
      (query as any).year = { $lte: maxYear };
    }
    if (transmission) {
      (query as any).transmission = transmission;
    }
    if (tag) {
      (query as any).tags = tag;
    }

    return Car.find(query).sort({ createdAt: -1 }).limit(50).exec();
  }
}
