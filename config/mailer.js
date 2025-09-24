import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  service: process.env.EMAIL_SERVICE || 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export async function sendEmail({ to, subject, html, attachments }) {
  try {
    const info = await transporter.sendMail({
      from: `BookApp <${process.env.EMAIL_USER}>`,
      to,
      subject,
      html,
      attachments, 
    });

    console.log('Correo enviado exitosamente:', info.response);
    return info;
  } catch (error) {
    console.error('Error al enviar el correo:', error);
  }
}