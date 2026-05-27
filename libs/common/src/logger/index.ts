import pino from "pino";
import { pinoHttp } from "pino-http";

const getLoggerMiddleware = (nodeEnv: string) => {
  const isProduction = nodeEnv === "PRODUCTION";

  const logger = pino({
    transport: !isProduction
      ? {
          target: "pino-pretty",
          options: { colorize: true, singleLine: true },
        }
      : undefined,
  });

  return pinoHttp({
    logger,
    customLogLevel: (_req, res, err) => {
      if (res.statusCode >= 500 || err) return "error";
      if (res.statusCode >= 400) return "warn";
      return "info";
    },
  });
};

export { getLoggerMiddleware };
