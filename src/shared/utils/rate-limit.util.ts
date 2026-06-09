export interface RateLimitHeaders {
  limit: number;
  remaining: number;
  reset: number;
}

export function extractRateLimitInfo(headers: Headers): RateLimitHeaders {
  const limit = headers.get('x-ratelimit-limit');
  const remaining = headers.get('x-ratelimit-remaining');
  const reset = headers.get('x-ratelimit-reset');

  return {
    limit: limit ? parseInt(limit, 10) : 60,
    remaining: remaining ? parseInt(remaining, 10) : 60,
    reset: reset ? parseInt(reset, 10) : Math.floor(Date.now() / 1000) + 3600
  };
}