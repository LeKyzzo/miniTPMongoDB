import { Schema, model, type HydratedDocument, type Model } from 'mongoose';

export interface ICar {
  make: string;          // Marque: Peugeot, Toyota, BMW
  model: string;         // Modèle: 208, Corolla, Serie 3
  year?: number;         // Année
  fuelType?: string;     // Essence, Diesel, Hybride, Electrique
  transmission?: string; // Manuelle, Automatique
  description?: string;
  tags?: string[];
  createdAt?: Date;
}

export type ICarDocument = HydratedDocument<ICar>;
export type CarModel = Model<ICar>;

const CarSchema = new Schema<ICar>(
  {
    make: { type: String, required: true, trim: true, index: true },
    model: { type: String, required: true, trim: true, index: true },
    year: { type: Number, index: true },
    fuelType: { type: String, index: true },
    transmission: { type: String, index: true },
    description: { type: String, default: '' },
    tags: { type: [String], default: [] },
    createdAt: { type: Date, default: Date.now },
  },
  {
    versionKey: false,
  }
);

// Index texte utile mais on utilise aussi $regex dans le service
CarSchema.index({ make: 'text', model: 'text', description: 'text' });

export const Car: CarModel = model<ICar>('Car', CarSchema);
