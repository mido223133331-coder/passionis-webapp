// Simple HTTP server with form submission logging (no email)
const http = require('http');
const fs = require('fs');
const path = require('path');
const querystring = require('querystring');

const PORT = 8001;
const dir = __dirname;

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

    req.on('end', () => {
      try {
        const formData = querystring.parse(body);
        const formType = formData.form_type || 'general';
        
        // Log form data to console
        console.log('\n✓ Form submitted!');
        console.log(`✓ Type: ${formType}`);
        console.log(`✓ Data: `, formData);
        console.log(`✓ Timestamp: ${new Date().toLocaleString()}\n`);
        
        // Save to file for record
        const logEntry = JSON.stringify({
          timestamp: new Date().toISOString(),
          type: formType,
          data: formData
        }) + '\n';
        
        fs.appendFile(path.join(dir, 'form-submissions.log'), logEntry, (err) => {
          if (err) console.error('Log error:', err);
        });

        // Send success response
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ 
          success: true, 
          message: 'تم استقبال طلبك بنجاح! سنتواصل معك قريباً.' 
        }));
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

server.listen(PORT, () => {
  console.log(`\n✓ Server running at http://localhost:${PORT}/`);
  console.log(`✓ Form submissions: POST /api/submit-form`);
  console.log(`✓ Test page: http://localhost:${PORT}/test-form.html`);
  console.log(`✓ Press Ctrl+C to stop\n`);
});
