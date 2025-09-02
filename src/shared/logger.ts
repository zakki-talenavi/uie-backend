import * as winston from "winston";

const { combine, timestamp, printf, colorize } = winston.format;

// Custom format log
const logFormat = printf((info: winston.Logform.TransformableInfo) => {
  return `[${info.timestamp}] ${info.level}: ${info.message}`;
});

export const logger = winston.createLogger({
  level: "info", // default: info (error < warn < info < http < verbose < debug < silly)
  format: combine(
    colorize(),
    timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
    logFormat
  ),
  transports: [
    new winston.transports.File({ filename: "logs/error.log", level: "error" }),
    new winston.transports.File({ filename: "logs/combined.log" }),
  ],
});

// supaya tidak crash di production tanpa console
if (process.env.NODE_ENV !== "production") {
  logger.add(
    new winston.transports.Console({
      format: combine(colorize(), logFormat),
    })
  );
}
