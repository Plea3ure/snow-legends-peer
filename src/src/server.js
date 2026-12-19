const WebSocket = require('ws');
const PORT = process.env.PORT || 9000;
const wss = new WebSocket.Server({ port: PORT });
wss.on('connection', (ws) => {
  ws.on('message', (data) => {
    const msg = data.toString();
    wss.clients.forEach((client) => {
      if (client !== ws && client.readyState === WebSocket.OPEN) client.send(msg);
    });
  });
});
console.log('WS relay started on port ' + PORT);
