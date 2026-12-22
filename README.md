# Live Analytics Dashboard – WebSocket & React

A simple real-time analytics dashboard built using React.js, Node.js, and WebSocket. The application demonstrates how live data can be streamed from a backend server to a React frontend without refreshing the page or repeatedly calling REST APIs.

## Features

- Real-time analytics updates using WebSocket.
- Live impressions and clicks counters.
- Persistent client-server connection.
- Automatic UI updates using React state.
- Live activity feed showing incoming messages.
- WebSocket connection status indicator.
- Simulated analytics data generated every second.

## Tech Stack

- React.js
- JavaScript (ES6+)
- Node.js
- WebSocket (`ws` package)
- Vite
- CSS3

## Project Structure

```text
live-analytics/
├── src/
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
├── server.js
├── package.json
└── index.html
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
cd live-analytics
```

### 2. Install dependencies

```bash
npm install
npm install ws
```

### 3. Start the WebSocket server

```bash
node server.js
```

The WebSocket server runs on:

`ws://localhost:8080`

### 4. Start the React application

Open another terminal and run:

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

## How It Works

1. The Node.js server creates a WebSocket connection on port 8080.
2. React connects to the WebSocket server.
3. The backend generates simulated analytics data every second.
4. Data is converted into JSON and sent to connected clients.
5. React receives messages through the `onmessage` event.
6. React state updates automatically, displaying the latest analytics without refreshing the page.

## Learning Objectives

This project demonstrates:

- WebSocket connection and communication.
- Real-time data streaming.
- Handling incoming JSON messages.
- Updating React state dynamically.
- Managing client connections.
- Understanding frontend-backend communication.

## Note

This project uses simulated analytics data for learning and demonstration purposes. It does not connect to actual advertising platforms or production analytics services.

---

**Built to understand real-time data streaming with React and WebSocket.**
