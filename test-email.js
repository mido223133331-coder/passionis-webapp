const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: '1passionis.1@gmail.com',
    pass: 'Passionis.13#'
  }
});

const mailOptions = {
  from: '1passionis.1@gmail.com',
  to: '1passionis.1@gmail.com',
  subject: 'Test Email from Node',
  html: '<h1>Test</h1><p>This is a test email</p>'
};

transporter.sendMail(mailOptions, (error, info) => {
  if (error) {
    console.error('Email error:', error);
  } else {
    console.log('Email sent:', info.response);
  }
  process.exit();
});
