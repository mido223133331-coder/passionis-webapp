// Advanced HTTP server with form submission & email support
const http = require('http');
const fs = require('fs');
const path = require('path');
const querystring = require('querystring');
const nodemailer = require('nodemailer');

const PORT = 7000;
const dir = __dirname;

// Email Configuration (Set these environment variables or update here)
const EMAIL_USER = process.env.EMAIL_USER || '1passionis.1@gmail.com';
const EMAIL_PASS = process.env.EMAIL_PASS || 'Passionis.13#'; // Use App Password for Gmail
const RECIPIENT_EMAIL = '1passionis.1@gmail.com';

// Create email transporter
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: EMAIL_USER,
    pass: EMAIL_PASS
  }
});

const mimeTypes = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'application/javascript',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2'
};

const server = http.createServer((req, res) => {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Handle preflight requests
  if (req.method === 'OPTIONS') {
    res.writeHead(200);
    res.end();
    return;
  }

  // Handle form submissions
  if (req.method === 'POST' && req.url === '/api/submit-form') {
    let body = '';
    
    req.on('data', chunk => {
      body += chunk.toString();
    });

    req.on('end', async () => {
      try {
        const formData = querystring.parse(body);
        
        // Determine form type
        const formType = formData.form_type || 'general';
        let emailContent = generateEmailContent(formData, formType);

        // Send email
        const mailOptions = {
          from: EMAIL_USER,
          to: RECIPIENT_EMAIL,
          subject: `New Form Submission - ${formType.toUpperCase()}`,
          html: emailContent
        };

        transporter.sendMail(mailOptions, (error, info) => {
          if (error) {
            console.error('Email error:', error);
            res.writeHead(500, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ 
              success: false, 
              message: 'خطأ في الإرسال. يرجى المحاولة لاحقاً.' 
            }));
          } else {
            console.log('Email sent:', info.response);
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ 
              success: true, 
              message: 'تم إرسال النموذج بنجاح! سنتواصل معك قريباً.' 
            }));
          }
        });
      } catch (err) {
        console.error('Form processing error:', err);
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ 
          success: false, 
          message: 'حدث خطأ أثناء معالجة النموذج' 
        }));
      }
    });
    return;
  }

  // Handle static files
  let filePath = path.join(dir, req.url === '/' ? '/index.html' : req.url);
  const ext = path.extname(filePath).toLowerCase();
  const mimeType = mimeTypes[ext] || 'application/octet-stream';

  fs.readFile(filePath, (err, content) => {
    if (err) {
      if (err.code === 'ENOENT') {
        res.writeHead(404, { 'Content-Type': 'text/html' });
        res.end('<h1>404 - Not Found</h1>', 'utf8');
      } else {
        res.writeHead(500);
        res.end('Server error', 'utf8');
      }
    } else {
      res.writeHead(200, { 'Content-Type': mimeType });
      res.end(content);
    }
  });
});

// Generate HTML email content based on form type
function generateEmailContent(formData, formType) {
  let html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background: #f5f5f5; border-radius: 10px;">
      <h2 style="color: #ff751f; border-bottom: 2px solid #ff751f; padding-bottom: 10px;">
        ${formType === 'job_application' ? '📋 طلب توظيف جديد' : formType === 'message' ? '💬 رسالة جديدة' : formType === 'quote' ? '📊 طلب عرض سعر' : '📝 نموذج جديد'}
      </h2>
      <div style="background: white; padding: 20px; border-radius: 8px; margin-top: 15px;">
  `;

  // Add form fields
  for (const [key, value] of Object.entries(formData)) {
    if (key !== 'form_type' && value) {
      const displayKey = key
        .replace(/_/g, ' ')
        .split(' ')
        .map(w => w.charAt(0).toUpperCase() + w.slice(1))
        .join(' ');
      
      html += `
        <p style="margin: 10px 0; border-bottom: 1px solid #eee; padding-bottom: 8px;">
          <strong style="color: #333;">${displayKey}:</strong><br/>
          <span style="color: #666;">${escapeHtml(value)}</span>
        </p>
      `;
    }
  }

  html += `
      </div>
      <div style="margin-top: 20px; text-align: center; color: #999; font-size: 12px;">
        <p>تم الإرسال من موقع Passionis Marketing</p>
        <p>© 2025 جميع الحقوق محفوظة</p>
      </div>
    </div>
  `;

  return html;
}

// HTML escape helper
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

server.listen(PORT, () => {
  console.log(`\n✓ Server running at http://localhost:${PORT}/`);
  console.log(`✓ Form submissions: POST /api/submit-form`);
  console.log(`✓ Email: ${EMAIL_USER}`);
  console.log(`✓ Press Ctrl+C to stop\n`);
});
