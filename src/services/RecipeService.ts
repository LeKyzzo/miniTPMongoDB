import { FilterQuery } from 'mongoose';
import { IRecipe, IRecipeDocument, Recipe } from '../models/Recipe';

export interface ListParams {
  page?: number;
  limit?: number;
}

export interface SearchFilters {
  keyword: string;
  cuisine?: string;
  maxDifficulty?: number;
  tag?: string;
}

export class RecipeService {
  async create(data: IRecipe): Promise<IRecipeDocument> {
    const recipe = new Recipe(data);
    return recipe.save();
  }

  async findById(id: string): Promise<IRecipeDocument | null> {
    return Recipe.findById(id).exec();
  }

  async list({ page = 1, limit = 10 }: ListParams = {}): Promise<{ items: IRecipeDocument[]; total: number; page: number; limit: number; }> {
    const skip = (page - 1) * limit;
    const [items, total] = await Promise.all([
      Recipe.find().sort({ createdAt: -1 }).skip(skip).limit(limit).exec(),
      Recipe.countDocuments().exec(),
    ]);
    return { items, total, page, limit };
  }

  async search({ keyword, cuisine, maxDifficulty, tag }: SearchFilters): Promise<IRecipeDocument[]> {
    const regex = new RegExp(keyword, 'i'); // insensible à la casse

    const query: FilterQuery<IRecipeDocument> = {
      $or: [{ title: { $regex: regex } }, { description: { $regex: regex } }],
    };

    if (cuisine) {
      query.cuisine = cuisine;
    }
    if (typeof maxDifficulty === 'number') {
      query.difficulty = { $lte: maxDifficulty } as any;
    }
    if (tag) {
      query.tags = tag;
    }

    return Recipe.find(query).sort({ createdAt: -1 }).limit(50).exec();
  }
}
