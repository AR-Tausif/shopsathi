import type { Request, Response, NextFunction } from "express";
import { logger } from "../lib/logger.util";
 

export function errorHandler(
  err: unknown,
  req: Request,
  res: Response,
  _next: NextFunction,
): void {
  const error = err instanceof Error ? err : new Error(String(err));
  logger.error({ err: error, url: req.url, method: req.method }, "Unhandled error");

  const status = (err as { status?: number })?.status ?? 500;
  res.status(status).json({
    success: false,
    message: status === 500 ? "Internal server error" : error.message,
  });
}
