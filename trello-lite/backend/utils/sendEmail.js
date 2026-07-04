const nodemailer = require("nodemailer");

console.log("EMAIL =", process.env.EMAIL);
// Keep an eye on security log prints in production setups!
console.log("EMAIL_PASS =", process.env.EMAIL_PASS ? "[DEFINED]" : "[MISSING]");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL,
    pass: process.env.EMAIL_PASS,
  },
});

/**
 * Dispatches a transactional system telemetry email.
 * @param {string} to - Recipient email target string address.
 * @param {string} subject - Transmission identification headline.
 * @param {string} text - Plain text alternative fallback layout.
 * @param {string} html - High-fidelity embedded HTML system layout.
 */
const sendEmail = async (to, subject, text, html) => {
  try {
    await transporter.sendMail({
      from: `"Workspace Core" <${process.env.EMAIL}>`, // Clean user-friendly alias string representation
      to,
      subject,
      text, 
      html, // Injected HTML template payload string mapped down from controller
    });
  } catch (error) {
    // Throw error upwards so your controller catch-block can capture internal network delivery failure points cleanly
    throw new Error(`SMTP Transport Layer Exception: ${error.message}`);
  }
};

module.exports = sendEmail;