const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;
const PUBLIC_DIR = __dirname;
const RSVP_FILE = path.join(__dirname, 'rsvps.json');

// Ensure rsvps.json exists and is initialized as an array
if (!fs.existsSync(RSVP_FILE)) {
    fs.writeFileSync(RSVP_FILE, JSON.stringify([], null, 2), 'utf8');
}

const MIME_TYPES = {
    '.html': 'text/html',
    '.css': 'text/css',
    '.js': 'text/javascript',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon',
    '.json': 'application/json'
};

const server = http.createServer((req, res) => {
    // 1. Handle API RSVP POST request
    if (req.method === 'POST' && req.url === '/api/rsvp') {
        let body = '';
        req.on('data', chunk => {
            body += chunk.toString();
        });
        
        req.on('end', () => {
            try {
                const newRsvp = JSON.parse(body);
                newRsvp.timestamp = new Date().toISOString();
                
                // Read current rsvps
                fs.readFile(RSVP_FILE, 'utf8', (err, data) => {
                    let rsvps = [];
                    if (!err && data) {
                        try {
                            rsvps = JSON.parse(data);
                        } catch (e) {
                            rsvps = [];
                        }
                    }
                    
                    // Only store accepted RSVPs
                    if (newRsvp.attendance === 'accept') {
                        rsvps.push(newRsvp);
                    }
                    
                    // Write back to file
                    fs.writeFile(RSVP_FILE, JSON.stringify(rsvps, null, 2), 'utf8', err => {
                        if (err) {
                            res.writeHead(500, { 'Content-Type': 'application/json' });
                            res.end(JSON.stringify({ success: false, error: 'Failed to save RSVP' }));
                            return;
                        }
                        res.writeHead(200, { 'Content-Type': 'application/json' });
                        res.end(JSON.stringify({ success: true, message: 'RSVP saved successfully' }));
                    });
                });
            } catch (e) {
                res.writeHead(400, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ success: false, error: 'Invalid JSON body' }));
            }
        });
        return;
    }
    
    // 2. Serve Static Files
    if (req.method === 'GET') {
        let filePath = path.join(PUBLIC_DIR, req.url === '/' ? 'index.html' : req.url);
        
        // Prevent directory traversal attacks
        const relative = path.relative(PUBLIC_DIR, filePath);
        if (relative && relative.startsWith('..')) {
            res.writeHead(403);
            res.end('403 Forbidden');
            return;
        }
        
        fs.stat(filePath, (err, stats) => {
            if (err || !stats.isFile()) {
                res.writeHead(404, { 'Content-Type': 'text/plain' });
                res.end('404 Not Found');
                return;
            }
            
            const ext = path.extname(filePath).toLowerCase();
            const contentType = MIME_TYPES[ext] || 'application/octet-stream';
            
            res.writeHead(200, { 'Content-Type': contentType });
            fs.createReadStream(filePath).pipe(res);
        });
        return;
    }
    
    res.writeHead(405, { 'Content-Type': 'text/plain' });
    res.end('Method Not Allowed');
});

server.listen(PORT, () => {
    console.log(`==================================================`);
    console.log(`Wedding invitation server is running locally!`);
    console.log(`View the site at: http://localhost:${PORT}`);
    console.log(`Submissions will be saved to: ${RSVP_FILE}`);
    console.log(`Press Ctrl+C to stop the server.`);
    console.log(`==================================================`);
});
