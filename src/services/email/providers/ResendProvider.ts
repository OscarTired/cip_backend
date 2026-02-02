import { Resend } from 'resend';
import { IEmailProvider, EmailOptions } from '../interfaces/IEmailProvider';
import { emailConfig } from '../../../config/email';

export class ResendProvider implements IEmailProvider {
  private resend: Resend;
  private fromEmail: string;
  private frontendUrl: string;

  constructor() {
    this.resend = new Resend(emailConfig.resendApiKey);
    this.fromEmail = emailConfig.from;
    this.frontendUrl = emailConfig.frontendUrl;
  }

  async sendEmail(options: EmailOptions): Promise<void> {
    try {
      await this.resend.emails.send({
        from: this.fromEmail,
        to: options.to,
        subject: options.subject,
        html: options.html,
      });
      console.log(` Email enviado a: ${options.to}`);
    } catch (error) {
      console.error('❌ Error al enviar email:', error);
      throw new Error('Error al enviar email');
    }
  }

  async sendVerificationEmail(to: string, token: string, nombre: string): Promise<void> {
    const verificationUrl = `${this.frontendUrl}/verificar-email?token=${token}`;
    const html = `
      <!DOCTYPE html>
      <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
            .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
            .button { display: inline-block; padding: 12px 30px; background: #667eea; color: white; text-decoration: none; border-radius: 5px; margin: 20px 0; }
            .footer { text-align: center; margin-top: 20px; color: #666; font-size: 12px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>🏗️ SMART CHANCAY</h1>
              <p>Verifica tu cuenta</p>
            </div>
            <div class="content">
              <h2>¡Hola ${nombre}!</h2>
              <p>Gracias por registrarte en SMART CHANCAY, la plataforma para la compra y venta de terrenos en la ZEEP de Chancay.</p>
              <p>Para activar tu cuenta, haz clic en el siguiente botón:</p>
              <div style="text-align: center;">
                <a href="${verificationUrl}" class="button">Verificar mi email</a>
              </div>
              <p>O copia y pega este enlace en tu navegador:</p>
              <p style="word-break: break-all; color: #667eea;">${verificationUrl}</p>
              <p><strong>Este enlace expirará en 24 horas.</strong></p>
              <p>Si no creaste esta cuenta, puedes ignorar este mensaje.</p>
            </div>
            <div class="footer">
              <p>© 2026 SMART CHANCAY - ZEEP Chancay, Perú</p>
            </div>
          </div>
        </body>
      </html>
    `;
    
    await this.sendEmail({
      to,
      subject: '🔐 Verifica tu email - SMART CHANCAY',
      html
    });
  }

  async sendPasswordResetEmail(to: string, token: string, nombre: string): Promise<void> {
    const resetUrl = `${this.frontendUrl}/restablecer-password?token=${token}`;
    const html = `
      <!DOCTYPE html>
      <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
            .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
            .button { display: inline-block; padding: 12px 30px; background: #f5576c; color: white; text-decoration: none; border-radius: 5px; margin: 20px 0; }
            .footer { text-align: center; margin-top: 20px; color: #666; font-size: 12px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>🔒 SMART CHANCAY</h1>
              <p>Recuperación de contraseña</p>
            </div>
            <div class="content">
              <h2>Hola ${nombre},</h2>
              <p>Recibimos una solicitud para restablecer tu contraseña.</p>
              <p>Haz clic en el siguiente botón para crear una nueva contraseña:</p>
              <div style="text-align: center;">
                <a href="${resetUrl}" class="button">Restablecer contraseña</a>
              </div>
              <p>O copia y pega este enlace en tu navegador:</p>
              <p style="word-break: break-all; color: #f5576c;">${resetUrl}</p>
              <p><strong>Este enlace expirará en 1 hora.</strong></p>
              <p>Si no solicitaste este cambio, ignora este mensaje y tu contraseña permanecerá sin cambios.</p>
            </div>
            <div class="footer">
              <p>© 2026 SMART CHANCAY - ZEEP Chancay, Perú</p>
            </div>
          </div>
        </body>
      </html>
    `;
    
    await this.sendEmail({
      to,
      subject: '🔑 Recuperación de contraseña - SMART CHANCAY',
      html
    });
  }

  async sendWelcomeEmail(to: string, nombre: string): Promise<void> {
    const html = `
      <!DOCTYPE html>
      <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
            .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
            .button { display: inline-block; padding: 12px 30px; background: #667eea; color: white; text-decoration: none; border-radius: 5px; margin: 20px 0; }
            .footer { text-align: center; margin-top: 20px; color: #666; font-size: 12px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>🎉 ¡Bienvenido a SMART CHANCAY!</h1>
            </div>
            <div class="content">
              <h2>¡Hola ${nombre}!</h2>
              <p>Tu cuenta ha sido verificada exitosamente. Ya puedes acceder a todas las funcionalidades de la plataforma.</p>
              <h3>¿Qué puedes hacer ahora?</h3>
              <ul>
                <li>🏗️ Explorar terrenos disponibles en la ZEEP de Chancay</li>
                <li>📊 Acceder a tu dashboard personalizado</li>
                <li>🤝 Conectar con otros usuarios</li>
                <li>📈 Gestionar tus inversiones</li>
              </ul>
              <div style="text-align: center;">
                <a href="${this.frontendUrl}/login" class="button">Ir a mi cuenta</a>
              </div>
            </div>
            <div class="footer">
              <p>© 2026 SMART CHANCAY - ZEEP Chancay, Perú</p>
            </div>
          </div>
        </body>
      </html>
    `;
    
    await this.sendEmail({
      to,
      subject: '🎉 ¡Bienvenido a SMART CHANCAY!',
      html
    });
  }
}
