export interface EmailOptions {
  to: string | string[];
  subject: string;
  html: string;
  text?: string;
}

export interface IEmailProvider {
  sendEmail(options: EmailOptions): Promise<void>;
  sendVerificationEmail(to: string, token: string, nombre: string): Promise<void>;
  sendPasswordResetEmail(to: string, token: string, nombre: string): Promise<void>;
  sendWelcomeEmail(to: string, nombre: string): Promise<void>;
}
