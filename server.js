const WebSocket = require('ws');

const wss = new WebSocket.Server({ port: 1234 });

wss.on('connection', function connection(ws) {
  console.log('[+] Client connected');
  ws.on('message', function incoming(data) {
    // Broadcast CRDT state updates
    wss.clients.forEach(function each(client) {
      if (client !== ws && client.readyState === WebSocket.OPEN) {
        client.send(data);
      }
    });
  });
});

console.log('CRDT WebSocket Server running on ws://localhost:1234');
