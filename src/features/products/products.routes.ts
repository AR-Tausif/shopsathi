import { Router } from "express";
import { z } from "zod";
import { Product } from "../../shared/model/product.model";
import { authenticate, requireAdmin } from "../../shared/middleware/auth.middleware";
import { validate } from "../../shared/utils/validate.util";

const router = Router();

const productSchema = z.object({
  name: z.string().min(1),
  description: z.string().min(1),
  price: z.number().min(0),
  category: z.string().min(1),
  stock: z.number().int().min(0).optional(),
  imageUrl: z.string().url().optional(),
});

const updateSchema = productSchema.partial();

router.get("/", async (req, res, next) => {
  try {
    const { category, search, page = "1", limit = "20" } = req.query as Record<string, string>;
    const filter: Record<string, unknown> = {};
    if (category) filter["category"] = category;
    if (search) filter["$text"] = { $search: search };

    const pageNum = Math.max(1, parseInt(page));
    const limitNum = Math.min(100, Math.max(1, parseInt(limit)));
    const skip = (pageNum - 1) * limitNum;

    const [products, total] = await Promise.all([
      Product.find(filter).skip(skip).limit(limitNum).sort({ createdAt: -1 }),
      Product.countDocuments(filter),
    ]);

    res.json({
      success: true,
      data: products,
      pagination: { page: pageNum, limit: limitNum, total, pages: Math.ceil(total / limitNum) },
    });
  } catch (err) {
    next(err);
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    const product = await Product.findById(req.params["id"]);
    if (!product) {
      res.status(404).json({ success: false, message: "Product not found" });
      return;
    }
    res.json({ success: true, data: product });
  } catch (err) {
    next(err);
  }
});

router.post("/", authenticate, requireAdmin, validate(productSchema), async (req, res, next) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json({ success: true, data: product });
  } catch (err) {
    next(err);
  }
});

router.put("/:id", authenticate, requireAdmin, validate(updateSchema), async (req, res, next) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params["id"], req.body, {
      new: true,
      runValidators: true,
    });
    if (!product) {
      res.status(404).json({ success: false, message: "Product not found" });
      return;
    }
    res.json({ success: true, data: product });
  } catch (err) {
    next(err);
  }
});

router.delete("/:id", authenticate, requireAdmin, async (req, res, next) => {
  try {
    const product = await Product.findByIdAndDelete(req.params["id"]);
    if (!product) {
      res.status(404).json({ success: false, message: "Product not found" });
      return;
    }
    res.json({ success: true, message: "Product deleted" });
  } catch (err) {
    next(err);
  }
});

export default router;
