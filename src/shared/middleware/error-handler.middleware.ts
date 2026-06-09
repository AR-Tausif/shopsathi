// import { Request, Response, NextFunction } from 'express';
// import { GitHubApiError } from '../../features/github-stats/services/github-api.service';

// export function errorHandler(err: Error, req: Request, res: Response, next: NextFunction): void {
//   console.error('[Error]', err);

//   if (err instanceof GitHubApiError) {
//     res.status(err.statusCode).json({
//       error: err.message,
//       details: err.details,
//       rateLimit: err.rateLimit
//     });
//     return;
//   }

//   res.status(500).json({
//     error: 'Internal server error',
//     details: err.message
//   });
// }