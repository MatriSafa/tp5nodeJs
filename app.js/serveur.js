const http = require('http');

const PORT = 3000;

console.log(" Démarrage du serveur HTTP...");

const serveur = http.createServer((req, res) => {
    console.log(`[${new Date().toLocaleTimeString()}] Requête: ${req.method} ${req.url}`);
    
    res.writeHead(200, { 
        'Content-Type': 'text/html; charset=utf-8',
        'X-Powered-By': 'Node.js' 
    });
    
    const html = `
    <!DOCTYPE html>
    <html>
    <head>
        <title>Serveur Node.js</title>
        <style>
            body { font-family: Arial; margin: 40px; background: #f0f0f0; }
            .container { background: white; padding: 20px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
            h1 { color: #2c3e50; }
        </style>
    </head>
    <body>
        <div class="container">
            <h1> Serveur Node.js Fonctionne !</h1>
            <p><strong>Heure:</strong> ${new Date().toLocaleString()}</p>
            <p><strong>URL:</strong> ${req.url}</p>
            <p><strong>Méthode:</strong> ${req.method}</p>
            <hr>
            <p> Votre serveur répond correctement aux requêtes HTTP</p>
        </div>
    </body>
    </html>
    `;
    
    res.end(html);
});

serveur.listen(PORT, () => {
    console.log("=".repeat(50));
    console.log(" SERVEUR DÉMARRÉ AVEC SUCCÈS !");
    console.log(" URL: http://localhost:" + PORT);
    console.log(" Testez-le dans votre navigateur web");
    console.log("  arrêter le serveur");
    console.log("=".repeat(50));
});

process.on('SIGINT', () => {
    console.log('\n Arrêt du serveur...');
    process.exit(0);
});