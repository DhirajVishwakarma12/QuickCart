const nodemailer = require("nodemailer");
const textforemial = require("../template/email");

// Create a Gmail SMTP transporter.
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.PASS_USER,
  },
});

// Send a one-time password (OTP) email.
const sendEmail = async function ({ email, otp, type = "verification" }) {
  try {
    const mailOptions = {
      from: {
        name: "TXO Company",
        address: process.env.EMAIL_USER,
      },
      to: email,
      subject: `TXO | Your OTP Code for Verification`,
      html: textforemial(otp),
    };

    // Send the email using the configured SMTP transporter.
    const info = await transporter.sendMail(mailOptions);

    console.log("Email sent successfully:", info.messageId);

    return {
      success: true,
      messageId: info.messageId,
    };
  } catch (error) {
    console.error("Email sending failed:", error.message);
    throw new Error("Unable to send OTP email");
  }
};

module.exports = sendEmail;