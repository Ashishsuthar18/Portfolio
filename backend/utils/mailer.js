const nodemailer = require("nodemailer");

/**
 * Sends a notification email when a new contact message arrives.
 * Silently does nothing if SMTP env vars aren't configured, since
 * messages are always saved to MongoDB regardless of email delivery.
 */
const sendContactNotification = async (message) => {
  if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS) {
    return; // Email notifications are optional
  }

  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT) || 587,
      secure: Number(process.env.SMTP_PORT) === 465,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from: `"Honey's Portfolio" <${process.env.SMTP_USER}>`,
      to: process.env.NOTIFY_EMAIL_TO || process.env.SMTP_USER,
      replyTo: message.email,
      subject: `New portfolio message: ${message.subject}`,
      text: `From: ${message.name} <${message.email}>\n\n${message.message}`,
      html: `
        <p><strong>From:</strong> ${message.name} (${message.email})</p>
        <p><strong>Subject:</strong> ${message.subject}</p>
        <p>${message.message.replace(/\n/g, "<br/>")}</p>
      `,
    });
  } catch (error) {
    // Never let a mail failure break the contact form submission
    console.error("Failed to send contact notification email:", error.message);
  }
};

module.exports = { sendContactNotification };
