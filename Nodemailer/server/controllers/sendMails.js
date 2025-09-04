const nodemailer = require("nodemailer");

const sendMail = async (name, email, token) => {
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    const info = await transporter.sendMail({
      from: process.env.SMTP_USER,
      to: email,
      subject: "Email Verification",
      html: `
        <h1>Hi ${name},</h1>
        <p>Please verify your email by clicking the link below:</p>
        <a href="http://localhost:3000/verify/${token}">Verify Email</a>
        <p>This link will expire in 1 hour.</p>
      `,
    });

    console.log("Email sent successfully:", info.messageId);
  } catch (error) {
    console.error("Error sending email:", error);
  }

  
};

module.exports = sendMail;
