
export class Logger {
  private static write(level: string, message: string): void {
    console.log(
      `[${new Date().toISOString()}] [${level}] ${message}`
    );
  }

  static info(message: string): void {
    this.write('INFO', message);
  }

  static error(message: string): void {
    this.write('ERROR', message);
  }

  static warn(message: string): void {
    this.write('WARN', message);
  }

  static debug(message: string): void {
    if (process.env.DEBUG === 'true') {
      this.write('DEBUG', message);
    }
  }
}
