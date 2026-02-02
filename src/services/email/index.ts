import { IEmailProvider } from './interfaces/IEmailProvider';
import { ResendProvider } from './providers/ResendProvider';
import { MockProvider } from './providers/MockProvider';
import { emailConfig } from '../../config/email';

class EmailService {
  private provider: IEmailProvider;

  constructor() {
    this.provider = this.createProvider();
  }

  private createProvider(): IEmailProvider {
    const providerType = emailConfig.provider.toLowerCase();
    
    switch (providerType) {
      case 'resend':
        console.log('Usando Resend como proveedor de email');
        return new ResendProvider();
      case 'mock':
        console.log('Usando MockProvider (modo desarrollo)');
        return new MockProvider();
      default:
        console.warn(`Proveedor de email desconocido: ${providerType}. Usando MockProvider`);
        return new MockProvider();
    }
  }

  async sendVerificationEmail(to: string, token: string, nombre: string): Promise<void> {
    return this.provider.sendVerificationEmail(to, token, nombre);
  }

  async sendPasswordResetEmail(to: string, token: string, nombre: string): Promise<void> {
    return this.provider.sendPasswordResetEmail(to, token, nombre);
  }

  async sendWelcomeEmail(to: string, nombre: string): Promise<void> {
    return this.provider.sendWelcomeEmail(to, nombre);
  }
}

export default new EmailService();
