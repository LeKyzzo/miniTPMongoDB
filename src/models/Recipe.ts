import { Schema, model, Document, Model } from 'mongoose';

export interface IRecipe {
  title: string;
  description: string;
  cuisine?: string; // ex: "italienne", "japonaise"
  difficulty?: number; // 1 (facile) à 5 (difficile)
  tags?: string[];
  createdAt?: Date;
}

export interface IRecipeDocument extends IRecipe, Document {}
export type RecipeModel = Model<IRecipeDocument>;

const RecipeSchema = new Schema<IRecipeDocument>(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    cuisine: { type: String, index: true },
    difficulty: { type: Number, min: 1, max: 5, index: true },
    tags: { type: [String], default: [] },
    createdAt: { type: Date, default: Date.now },
  },
  {
    versionKey: false,
  }
);

RecipeSchema.index({ title: 'text', description: 'text' });

export const Recipe: RecipeModel = model<IRecipeDocument>('Recipe', RecipeSchema);
