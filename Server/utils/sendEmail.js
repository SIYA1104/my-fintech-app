// utils/sendEmail.js
const { Resend } = require('resend');
require('dotenv').config();

const resend = new Resend(process.env.RESEND_API_KEY);

const sendEmail = async (to, subject, text) => {
  try {
    const result = await resend.emails.send({
      from: process.env.EMAIL_FROM,
      to,
      subject,
      html: `<p>${text}</p>`,
    });

    console.log("📨 Email API response:", result);

    if (result.error) {
      console.error("❌ Resend error:", result.error.message);
      return false;
    }

    console.log("✅ Email sent successfully! ID:", result.data.id);
    return true;
  } catch (error) {
    console.error("❌ Exception while sending email:", error.message);
    return false;
  }
};

module.exports = sendEmail;
