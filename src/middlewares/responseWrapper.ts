import type { Context } from "hono";

interface ResponseOptions {
  status?: number;
  message?: string;
}

export function sendResponse(c: Context, data: any, options: ResponseOptions = {}) {
  const { status = 200, message } = options;

  return c.json(
    {
      success: status < 400,
      message: message || undefined,
      data,
    },
    status as any,
  );
}

export function sendError(c: Context, message: string, status = 500) {
  return c.json(
    {
      success: false,
      message,
    },
    status as any,
  );
}
