# ⚡ WebSocket Live Analytics Dashboard

### Real-Time Data Streaming with React.js, Node.js & WebSocket

A real-time analytics dashboard that demonstrates how WebSocket enables continuous, two-way communication between a React frontend and a Node.js backend. Watch analytics data update automatically without refreshing the page or repeatedly requesting APIs.

<p align="center">

  ![React](https://img.shields.io/badge/React-2026-61DAFB?style=for-the-badge&logo=react&logoColor=black)
  ![Node.js](https://img.shields.io/badge/Node.js-Backend-339933?style=for-the-badge&logo=node.js&logoColor=white)
  ![WebSocket](https://img.shields.io/badge/WebSocket-Real--Time-010101?style=for-the-badge)
  ![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

</p>

---

## 🚀 Features

- 📊 **Live Analytics:** Automatically updates impressions and clicks.
- ⚡ **Real-Time Streaming:** Receives data through persistent WebSocket connections.
- 🔄 **Automatic UI Updates:** React state updates whenever new messages arrive.
- 🟢 **Connection Status:** Displays WebSocket connection status.
- 📡 **Live Activity Feed:** Displays recently received analytics messages.
- 🖥️ **Responsive UI:** Clean dashboard layout for desktop and mobile.
- 🔌 **Multiple Clients:** Broadcasts analytics updates to all connected clients.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend UI |
| JavaScript (ES6+) | Application logic |
| Node.js | Backend server |
| WebSocket (ws) | Real-time communication |
| Vite | Development environment |
| CSS3 | Styling and responsive design |

## 🏗️ How It Works

```text
       Node.js WebSocket Server
                  |
                  |
         Generates Live Data
                  |
                  ▼
          WebSocket Connection
                  |
          ┌───────┴────────┐
          ▼                ▼
       React App        React App
          |                |
          ▼                ▼
     Dashboard         Dashboard
     Updates            Updates
```

### Data Flow

1. Node.js starts a WebSocket server on port `8080`.
2. React establishes a persistent WebSocket connection.
3. The backend generates simulated analytics data every second.
4. The server broadcasts JSON messages to connected clients.
5. React receives messages through the `onmessage` event.
6. React updates its state and automatically re-renders the dashboard.

## 📂 Project Structure

```text
WebSocket-Live-Analytics-Server/
│
├── src/
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
│
├── server.js
├── index.html
├── package.json
├── package-lock.json
└── README.md
```

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/yash-lko/WebSocket-Live-Analytics-Server.git
```

### 2. Navigate to Project

```bash
cd WebSocket-Live-Analytics-Server
```

### 3. Install Dependencies

```bash
npm install
npm install ws
```

### 4. Start the WebSocket Server

Open the first terminal:

```bash
node server.js
```

Server runs at:

`ws://localhost:8080`

### 5. Start the React Application

Open a second terminal:

```bash
npm run dev
```

Open the local URL provided by Vite, usually:

`http://localhost:5173`

**Note:** Keep both terminals running to receive live updates.

## 💡 Key WebSocket Concepts Demonstrated

| Concept | Implementation |
|---|---|
| Server Creation | `new WebSocket.Server()` |
| Client Connection | `wss.on("connection")` |
| Message Receiving | `socket.onmessage` |
| Sending Data | `client.send()` |
| JSON Parsing | `JSON.parse()` |
| State Management | React `useState` |
| Lifecycle Management | React `useEffect` |
| Connection Cleanup | `socket.close()` |

## 🎯 Learning Objectives

This project was developed to understand:

- How WebSocket communication works.
- How live streaming data reaches a React application.
- How to handle incoming server messages.
- How to update React components dynamically.
- How frontend and backend communicate using WebSocket.
- How persistent connections differ from traditional HTTP requests.

## 🔮 Future Improvements

- Automatic WebSocket reconnection.
- Historical analytics charts.
- Campaign-wise filtering.
- Improved error handling.
- Production-ready backend integration.

## 👨‍💻 Author

**Yashwant Nishad**

Frontend Engineer | React.js | JavaScript | TypeScript | Next.js

- GitHub: [@yash-lko](https://github.com/yash-lko)
- LinkedIn: [Yashwant Nishad](https://www.linkedin.com/in/yashwant-kumar-nishad/)

---

⭐ If you find this project useful, consider giving it a star!

**Note:** Analytics values are randomly generated for demonstration and learning purposes. This project does not use actual advertising traffic.
