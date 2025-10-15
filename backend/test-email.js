import nodemailer from "nodemailer";
import dotenv from "dotenv";
dotenv.config();

async function sendTestEmail() {
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS, // Gmail App Password
      },
    });

    // Verify connection
    transporter.verify((error, success) => {
      if (error) {
        console.error("SMTP connection failed:", error);
      } else {
        console.log("✅ Gmail SMTP connection successful!");
      }
    });

    // Send a test email
    const info = await transporter.sendMail({
      from: `"School Management" <${process.env.SENDER_EMAIL}>`,
      to: process.env.SMTP_USER, // send to yourself
      subject: "Test Email ✔",
      text: "This is a test email from Nodemailer!",
    });

    console.log("Message sent: %s", info.messageId);
  } catch (err) {
    console.error("Error sending test email:", err);
  }
}

sendTestEmail();
