const { WebSocketServer } = require('ws');

const wss = new WebSocketServer({ port: 5050 });

wss.on('connection', function connection(ws) {
    ws.on('error', console.error);

    ws.on('message', function message(data, isBinary) {
        const messageData = data.toString()
        // console.log(messageData)

        wss.clients.forEach(function each(client) {
            if (client.readyState === ws.OPEN) {
                client.send(messageData, { binary: isBinary });
            }
        });
    });

});