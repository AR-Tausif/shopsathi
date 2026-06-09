import { Router, type IRouter } from "express";
import healthRouter from "../features/health/health.routes";
import authRouter from "../features/auth/auth.routes";
import productsRouter from "../features/products/products.routes";
import ordersRouter from "../features/orders/orders.routes";
import usersRouter from "../features/users/users.routes";
import docsRouter from "./docs/docs.route";

const router: IRouter = Router();

router.use(healthRouter);
router.use("/auth", authRouter);
router.use("/products", productsRouter);
router.use("/orders", ordersRouter);
router.use("/users", usersRouter);
router.use("/docs", docsRouter)

export default router;
