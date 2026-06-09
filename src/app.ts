import express, { type Express } from "express";
import cors from "cors";
import pinoHttp from "pino-http";
import router from "./features/index.routes";
import { logger } from "./shared/lib/logger.util";
import { errorHandler } from "./shared/middleware/error-handle.middleware";


const app: Express = express();

app.use(
  pinoHttp({
    logger,
    serializers: {
      req(req) {
        return {
          id: req.id,
          method: req.method,
          url: req.url?.split("?")[0],
        };
      },
      res(res) {
        return {
          statusCode: res.statusCode,
        };
      },
    },
  }),
);
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.get("/", async(req, res)=>{
  res.redirect(301, '/api/docs')
})
app.use("/api", router);

app.use(errorHandler);

export default app;
