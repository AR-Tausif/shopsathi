import { Router } from "express";
import { z } from "zod";
import { authenticate, AuthRequest, requireAdmin } from "../../shared/middleware/auth.middleware";
import { validate } from "../../shared/utils/validate.util";
import { Product } from "../../shared/model/product.model";
import { Order } from "../../shared/model/order.model";


const router = Router();

const orderSchema = z.object({
  items: z.array(
    z.object({
      product: z.string().min(1),
      quantity: z.number().int().min(1),
    }),
  ).min(1),
  shippingAddress: z.object({
    street: z.string().min(1),
    city: z.string().min(1),
    state: z.string().min(1),
    postalCode: z.string().min(1),
    country: z.string().min(1),
  }),
});

const statusSchema = z.object({
  status: z.enum(["pending", "processing", "shipped", "delivered", "cancelled"]),
});

router.post("/", authenticate, validate(orderSchema), async (req: AuthRequest, res, next) => {
  try {
    const { items, shippingAddress } = req.body;

    const productIds = items.map((i: { product: string }) => i.product);
    const products = await Product.find({ _id: { $in: productIds } });
    const productMap = new Map(products.map((p) => [String(p._id), p]));

    let totalAmount = 0;
    const resolvedItems = [];

    for (const item of items) {
      const product = productMap.get(item.product);
      if (!product) {
        res.status(404).json({ success: false, message: `Product ${item.product} not found` });
        return;
      }
      if (product.stock < item.quantity) {
        res.status(400).json({
          success: false,
          message: `Insufficient stock for product: ${product.name}`,
        });
        return;
      }
      totalAmount += product.price * item.quantity;
      resolvedItems.push({ product: product._id, quantity: item.quantity, price: product.price });
    }

    await Promise.all(
      items.map((item: { product: string; quantity: number }) =>
        Product.findByIdAndUpdate(item.product, { $inc: { stock: -item.quantity } }),
      ),
    );

    const order = await Order.create({
      user: req.user!.userId,
      items: resolvedItems,
      totalAmount,
      shippingAddress,
    });

    await order.populate("items.product", "name price imageUrl");

    res.status(201).json({ success: true, data: order });
  } catch (err) {
    next(err);
  }
});

router.get("/my", authenticate, async (req: AuthRequest, res, next) => {
  try {
    const orders = await Order.find({ user: req.user!.userId })
      .populate("items.product", "name price imageUrl")
      .sort({ createdAt: -1 });
    res.json({ success: true, data: orders });
  } catch (err) {
    next(err);
  }
});

router.get("/", authenticate, requireAdmin, async (_req, res, next) => {
  try {
    const orders = await Order.find()
      .populate("user", "name email")
      .populate("items.product", "name price")
      .sort({ createdAt: -1 });
    res.json({ success: true, data: orders });
  } catch (err) {
    next(err);
  }
});

router.get("/:id", authenticate, async (req: AuthRequest, res, next) => {
  try {
    const order = await Order.findById(req.params["id"])
      .populate("items.product", "name price imageUrl")
      .populate("user", "name email");

    if (!order) {
      res.status(404).json({ success: false, message: "Order not found" });
      return;
    }

    const isOwner = String(order.user._id ?? order.user) === req.user!.userId;
    if (!isOwner && req.user!.role !== "admin") {
      res.status(403).json({ success: false, message: "Access denied" });
      return;
    }

    res.json({ success: true, data: order });
  } catch (err) {
    next(err);
  }
});

router.patch("/:id/status", authenticate, requireAdmin, validate(statusSchema), async (req, res, next) => {
  try {
    const order = await Order.findByIdAndUpdate(
      req.params["id"],
      { status: req.body.status },
      { new: true, runValidators: true },
    ).populate("items.product", "name price");

    if (!order) {
      res.status(404).json({ success: false, message: "Order not found" });
      return;
    }
    res.json({ success: true, data: order });
  } catch (err) {
    next(err);
  }
});

export default router;
