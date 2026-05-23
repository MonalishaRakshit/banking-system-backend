const nodemailer = require("nodemailer");

/* To contact SMTP servers of google we need transporter , SMTP server manages sending emails */
/* So when we need to send email in any email address the request goes through My server -> transpoter -> SMTP -> required email address */
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    type: "OAuth2",
    user: process.env.EMAIL_USER,
    clientId: process.env.CLIENT_ID,
    clientSecret: process.env.CLIENT_SECRET,
    refreshToken: process.env.REFRESH_TOKEN,
  },
});

// Verify the connection configuration
transporter.verify((error, success) => {
  if (error) {
    console.error("Error connecting to email server:", error);
  } else {
    console.log("Email server is ready to send messages");
  }
});

// Function to send email
const sendEmail = async (to, subject, text, html) => {
  try {
    const info = await transporter.sendMail({
      from: `"Backend Ledger" <${process.env.EMAIL_USER}>`, // sender address
      to, // list of receivers
      subject, // Subject line
      text, // plain text body
      html, // html body
    });

    console.log("Message sent: %s", info.messageId);
    console.log("Preview URL: %s", nodemailer.getTestMessageUrl(info));
  } catch (error) {
    console.error("Error sending email:", error);
  }
};

/* function to send Registration completion email to the user */
async function sendRegistrationEmail(userEmail, name) {
  const subject = "Welcome to Backend Ledger!";

  const text = `Hello ${name}, \n\nThank You for registering at Backend Ledger. We're excited to have on board!\n\nBest regards,\nThe Backend Ledger Team`;

  const html = `<p>Hello ${name},</p><p>Thank you for registering at Backend
  Ledger. We're excited to have you on board !</p><p>Best regards,<br>The Backend
  Ledger Team</p>`;

  await sendEmail(userEmail, subject, text, html);
}

/* function to send successful transaction email to the user */
async function sendTransactionEmail(userEmail, name, amount, toAccount) {
  const subject = "Transaction Successful!";
  const text = `Hello ${name},\n\nYour transaction of $${amount} to account ${toAccount} was Successful.\n\nBest regards,\nThe Backend Ledger Team`;
  const html = `<p>Hello ${name},<p/><p>Your transaction of $${amount} to account ${toAccount} was Successful.</p><p>Best regards,<br>The Backend Ledger Team</p>`;

  await sendEmail(userEmail, subject, text, html);
}

/* function to send Faild transaction email to the user */
async function sendTransactionFailureEmail(userEmail, name, amount, toAccount) {
  const subject = "Transaction Failed!!!";
  const text = `Hello ${name},\n\nWe regret to informe you that your transaction of $${amount} to account ${toAccount} was Failed.\n\nTry again...,\nThe Backend Ledger Team`;
  const html = `<p>Hello ${name},<p/><p>We regret to informe you that your transaction of $${amount} to account ${toAccount} was Failed.</p><p>Try again...,<br>The Backend Ledger Team</p>`;

  await sendEmail(userEmail, subject, text, html);
}

module.exports = {
  sendRegistrationEmail,
  sendTransactionEmail,
  sendTransactionFailureEmail,
};
