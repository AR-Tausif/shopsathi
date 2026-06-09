import { Router } from "express";
import { apiReference } from "@scalar/express-api-reference";
import { openApiSpec } from "../../shared/lib/openapi";


const router = Router();

router.get("/openapi.json", (_req, res) => {
  res.json(openApiSpec);
});

router.use(
  "/",
  apiReference({
    content: openApiSpec,
    theme: "purple",
    pageTitle: "ShopSathi API Docs",
    metaData: {
      title: "ShopSathi API",
      description: "E-Commerce REST API — JWT auth, RBAC, products, orders, users",
    },
  }),
);

const docsRouter = router;
export default docsRouter;
