import dotenv from 'dotenv';

dotenv.config();

export const emailConfig = {
  provider: process.env.EMAIL_PROVIDER || 'mock',
  resendApiKey: process.env.RESEND_API_KEY || '',
  from: process.env.EMAIL_FROM || 'noreply@smartchancay.pe',
  frontendUrl: process.env.FRONTEND_URL || 'http://localhost:5173'
};
