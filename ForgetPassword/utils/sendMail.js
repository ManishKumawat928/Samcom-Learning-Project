const nodemailer = require("nodemailer");
const cron = require("node-cron");

const sendMail = async (email, type, token) => {
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    // Email Content According to Type
    let subject, htmlContent;
    if (type === "verify") {
      subject = "Account Verification";
      htmlContent = `
        <h1>Verify Your Account</h1>
        <p>Please click below link for verify your account:</p>
        <p>http://localhost:3000/auth/verify-email/${token}</p>
                <p>This link will expire in 1 hour.</p>

      `;
    } else if (type === "reset") {
      subject = "Forget Password";
      htmlContent = `
        <h1>Reset Password</h1>
        <p>Please click below link for reset password:</p>
        <p>http://localhost:3000/auth/reset-password/${token}</p>
        <p>This link will expire in 10m.</p>
      `;
    }

    const info = await transporter.sendMail({
      from: process.env.SMTP_USER,
      to: email,
      subject: subject,
      html: htmlContent,
    });
    console.log("Email sent successfully:", info.messageId);
  } catch (error) {
    console.log(error);
  }
};

module.exports = sendMail;
