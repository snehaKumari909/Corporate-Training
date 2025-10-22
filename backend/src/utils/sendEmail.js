const nodemailer = require("nodemailer");

const sendEmail = async (to, subject, html) => {
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail", // simpler than host/port for Gmail
      auth: {
        user: process.env.EMAIL_USER, // your Gmail address
        pass: process.env.EMAIL_PASS, // your Gmail App Password
      },
    });

    const mailOptions = {
      from: `"B2World" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      html, 
    };

    await transporter.sendMail(mailOptions);

    console.log(`✅ Email sent successfully to ${to}`);
  } catch (err) {
    console.error("❌ Error sending email:", err.message);
    throw new Error("Email could not be sent");
  }
};

module.exports = sendEmail;
