import app from "./app";
import CONFIG from "./shared/config/env";
import { connectDB } from "./shared/lib/db.util";
import { logger } from "./shared/lib/logger.util";

const port = CONFIG.PORT;

if (!port) {
  throw new Error("PORT environment variable is required but was not provided.");
}


connectDB()
  .then(() => {
    app.listen(port, (err) => {
      if (err) {
        logger.error({ err }, "Error listening on port");
        process.exit(1);
      }
      logger.info({ port }, "ShopSathi API listening");
    });
  })
  .catch((err) => {
    logger.error({ err }, "Failed to connect to MongoDB");
    process.exit(1);
  });
