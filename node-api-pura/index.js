const http = require('http')

 

const routes = {
    '/': () => ({ message: 'Bem-vindo à API pura!'}),
    '/usuarios': () => ([
        { id: 1, nome: 'João'},
        { id: 2, nome: 'Maria'},
    ])
}

const server = http.createServer((req,res) => {

    const { url, method } = req;

    if (method === 'GET' && routes[url]) {
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify(routes[url]()))    
    }

    else if( method==='POST' && url === '/usuarios') {

        let body = '';
        req.on('data', chunk => {
            body += chunk.toString()
        })
        req.on('end', () => {
            const dados = JSON.parse(body);
            res.writeHead(201, { 'Content-Type': 'application/json'})
            res.end(JSON.stringify({ mensagem: 'Usuario criado', dados }))
        })
    }

    else {
        res.writeHead(404, { 'Content-Type': 'application/json'})
        res.end(JSON.stringify({ erro: 'Rota não encontrada'}))
    }

})

server.listen(3000, () => {
    console.log('Servidor rodando em http://localhost:3000')
})