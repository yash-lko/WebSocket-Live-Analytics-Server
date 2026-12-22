
const WebSocket = require("ws");

// 1. Create WebSocket server
const wss = new WebSocket.Server({
  port: 8080
});

console.log("WebSocket server running on port 8080");

// 2. Handle new client connections
wss.on("connection", (socket) => {
  console.log("React client connected");

  socket.on("close", () => {
    console.log("React client disconnected");
  });
});

// 3. Generate live analytics data every second
setInterval(() => {

  const data = {
    impressions: Math.floor(Math.random() * 100),
    clicks: Math.floor(Math.random() * 20),
    time: new Date().toLocaleTimeString()
  };

  // 4. Send data to all connected clients
  wss.clients.forEach((client) => {

    if (client.readyState === WebSocket.OPEN) {
      client.send(JSON.stringify(data));
    }

  });

}, 1000);
