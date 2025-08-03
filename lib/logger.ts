import fs from "fs"
import path from "path"

export enum LogLevel {
  ERROR = 0,
  WARN = 1,
  INFO = 2,
  DEBUG = 3,
}

interface LogEntry {
  timestamp: string
  level: string
  message: string
  meta?: any
}

class Logger {
  private logLevel: LogLevel
  private logDir: string

  constructor() {
    this.logLevel = this.getLogLevel()
    this.logDir = process.env.LOG_DIR || "./logs"
    this.ensureLogDirectory()
  }

  private getLogLevel(): LogLevel {
    const level = process.env.LOG_LEVEL?.toUpperCase() || "INFO"
    switch (level) {
      case "ERROR":
        return LogLevel.ERROR
      case "WARN":
        return LogLevel.WARN
      case "INFO":
        return LogLevel.INFO
      case "DEBUG":
        return LogLevel.DEBUG
      default:
        return LogLevel.INFO
    }
  }

  private ensureLogDirectory(): void {
    if (!fs.existsSync(this.logDir)) {
      fs.mkdirSync(this.logDir, { recursive: true })
    }
  }

  private shouldLog(level: LogLevel): boolean {
    return level <= this.logLevel
  }

  private formatLogEntry(level: string, message: string, meta?: any): LogEntry {
    return {
      timestamp: new Date().toISOString(),
      level,
      message,
      meta,
    }
  }

  private writeToFile(entry: LogEntry): void {
    const filename = `${new Date().toISOString().split("T")[0]}.log`
    const filepath = path.join(this.logDir, filename)
    const logLine = JSON.stringify(entry) + "\n"

    fs.appendFileSync(filepath, logLine)
  }

  private log(level: LogLevel, levelName: string, message: string, meta?: any): void {
    if (!this.shouldLog(level)) return

    const entry = this.formatLogEntry(levelName, message, meta)

    // Console output
    const consoleMessage = `[${entry.timestamp}] ${levelName}: ${message}`
    switch (level) {
      case LogLevel.ERROR:
        console.error(consoleMessage, meta || "")
        break
      case LogLevel.WARN:
        console.warn(consoleMessage, meta || "")
        break
      case LogLevel.INFO:
        console.info(consoleMessage, meta || "")
        break
      case LogLevel.DEBUG:
        console.debug(consoleMessage, meta || "")
        break
    }

    // File output
    if (process.env.NODE_ENV === "production") {
      this.writeToFile(entry)
    }
  }

  error(message: string, meta?: any): void {
    this.log(LogLevel.ERROR, "ERROR", message, meta)
  }

  warn(message: string, meta?: any): void {
    this.log(LogLevel.WARN, "WARN", message, meta)
  }

  info(message: string, meta?: any): void {
    this.log(LogLevel.INFO, "INFO", message, meta)
  }

  debug(message: string, meta?: any): void {
    this.log(LogLevel.DEBUG, "DEBUG", message, meta)
  }

  // Request logging middleware
  logRequest(req: any, res: any, duration: number): void {
    const logData = {
      method: req.method,
      url: req.url,
      statusCode: res.statusCode,
      duration: `${duration}ms`,
      userAgent: req.headers["user-agent"],
      ip: req.ip || req.connection.remoteAddress,
    }

    if (res.statusCode >= 400) {
      this.error(`HTTP ${res.statusCode} ${req.method} ${req.url}`, logData)
    } else {
      this.info(`HTTP ${res.statusCode} ${req.method} ${req.url}`, logData)
    }
  }
}

export const logger = new Logger()
