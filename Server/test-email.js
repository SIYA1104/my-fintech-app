// testEmail.js
require('dotenv').config();
const { Resend } = require('resend');

const resend = new Resend(process.env.RESEND_API_KEY);

(async () => {
  try {
    const result = await resend.emails.send({
      from: process.env.EMAIL_FROM,
      to: "desperaux2511.org@gmail.com", // 👈 Replace this
      subject: "Test Email from Resend",
      html: "<h2>✅ This is a test email from your Fintech backend!</h2>",
    });

    console.log("📨 Resend API response:", result);

    if (result.error) {
      console.error("❌ Error:", result.error.message);
    } else {
      console.log("✅ Email sent successfully!");
    }
  } catch (err) {
    console.error("❌ Exception:", err.message);
  }
})();
