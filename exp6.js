const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;
const pagesDirectory = path.join(__dirname, 'pages');

function servePage(res, fileName, pageName) {
    fs.readFile(path.join(pagesDirectory, fileName), 'utf8', (err, html) => {
        if (err) {
            if (err.code === 'ENOENT') {
                return res.status(404).send(`${pageName} page not found`);
            }
            console.error(`Error reading ${pageName} page:`, err);
            return res.sendStatus(500);
        }

        res.send(html);
    });
}

app.get('/', (req, res) => {
    servePage(res, 'home.html', 'home');
});

app.get('/about', (req, res) => {
    servePage(res, 'about.html', 'about');
});

app.get('/contact', (req, res) => {
    servePage(res, 'contact.html', 'contact');
});

app.use((req, res) => {
    res.status(404).send('Page not found');
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
