import mongoose, { Schema, type Document } from "mongoose";

export interface IProduct extends Document {
  name: string;
  description: string;
  price: number;
  category: string;
  stock: number;
  imageUrl?: string;
  createdAt: Date;
  updatedAt: Date;
}

const productSchema = new Schema<IProduct>(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    price: { type: Number, required: true, min: 0 },
    category: { type: String, required: true, trim: true },
    stock: { type: Number, required: true, min: 0, default: 0 },
    imageUrl: { type: String },
  },
  { timestamps: true },
);

productSchema.index({ name: "text", description: "text", category: "text" });

export const Product = mongoose.model<IProduct>("Product", productSchema);
