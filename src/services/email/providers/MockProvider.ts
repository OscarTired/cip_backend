import { IEmailProvider, EmailOptions } from '../interfaces/IEmailProvider';

export class MockProvider implements IEmailProvider {
  async sendEmail(options: EmailOptions): Promise<void> {
    console.log(' [MOCK EMAIL] Email simulado:');
    console.log('   Para:', options.to);
    console.log('   Asunto:', options.subject);
    console.log('   Contenido HTML:', options.html.substring(0, 100) + '...');
    console.log('    Email "enviado" (modo desarrollo)');
  }

  async sendVerificationEmail(to: string, token: string, nombre: string): Promise<void> {
    console.log(' [MOCK EMAIL] Email de verificación:');
    console.log('   Para:', to);
    console.log('   Nombre:', nombre);
    console.log('   Token:', token);
    console.log('   URL:', `${process.env.FRONTEND_URL}/verificar-email?token=${token}`);
  }

  async sendPasswordResetEmail(to: string, token: string, nombre: string): Promise<void> {
    console.log(' [MOCK EMAIL] Email de recuperación:');
    console.log('   Para:', to);
    console.log('   Nombre:', nombre);
    console.log('   Token:', token);
    console.log('   URL:', `${process.env.FRONTEND_URL}/restablecer-password?token=${token}`);
  }

  async sendWelcomeEmail(to: string, nombre: string): Promise<void> {
    console.log(' [MOCK EMAIL] Email de bienvenida:');
    console.log('   Para:', to);
    console.log('   Nombre:', nombre);
  }
}
