
import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [analytics, setAnalytics] = useState({
    impressions: 0,
    clicks: 0,
    time: "--:--:--"
  });

  const [status, setStatus] = useState("Connecting");
  const [activities, setActivities] = useState([]);

  useEffect(() => {
    const socket = new WebSocket("ws://localhost:8080");

    socket.onopen = () => {
      setStatus("Connected");
      console.log("WebSocket connected");
    };

    socket.onmessage = (event) => {
      const data = JSON.parse(event.data);

      setAnalytics(data);

      const newActivity = {
        id: Date.now(),
        impressions: data.impressions,
        clicks: data.clicks,
        time: data.time
      };

      setActivities((previous) =>
        [newActivity, ...previous].slice(0, 8)
      );
    };

    socket.onerror = () => {
      setStatus("Error");
    };

    socket.onclose = () => {
      setStatus("Disconnected");
    };

    return () => {
      socket.close();
    };
  }, []);

  const statusClass =
    status === "Connected"
      ? "connected"
      : status === "Error"
      ? "error"
      : "disconnected";

  return (
    <div className="dashboard">

      <header className="topbar">
        <div>
          <h1>Analytics Dashboard</h1>
          <p>Real-time campaign performance</p>
        </div>

        <div className={`connection ${statusClass}`}>
          <span className="status-dot"></span>
          {status}
        </div>
      </header>

      <main>
        <div className="section-heading">
          <div>
            <h2>Overview</h2>
            <p>Live streaming analytics</p>
          </div>
          <span className="live-label">● LIVE DATA</span>
        </div>

        <div className="stats-grid">

          <div className="stat-card">
            <div className="stat-icon blue">👁</div>
            <p>Total Impressions</p>
            <h2>{analytics.impressions.toLocaleString()}</h2>
            <span>Latest server update</span>
          </div>

          <div className="stat-card">
            <div className="stat-icon green">↗</div>
            <p>Total Clicks</p>
            <h2>{analytics.clicks.toLocaleString()}</h2>
            <span>Latest server update</span>
          </div>

          <div className="stat-card">
            <div className="stat-icon purple">◷</div>
            <p>Last Updated</p>
            <h2 className="time-value">{analytics.time}</h2>
            <span>Server timestamp</span>
          </div>

        </div>

        <section className="activity-card">
          <div className="activity-header">
            <div>
              <h2>Live Activity</h2>
              <p>Incoming WebSocket messages</p>
            </div>
            <span className="message-count">
              {activities.length} messages
            </span>
          </div>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Event</th>
                  <th>Impressions</th>
                  <th>Clicks</th>
                  <th>Received At</th>
                </tr>
              </thead>

              <tbody>
                {activities.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="empty">
                      Waiting for live data...
                    </td>
                  </tr>
                ) : (
                  activities.map((activity) => (
                    <tr key={activity.id}>
                      <td>
                        <span className="event-dot"></span>
                        Analytics Update
                      </td>
                      <td>{activity.impressions}</td>
                      <td>{activity.clicks}</td>
                      <td>{activity.time}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>

      </main>

      <footer>
        React + WebSocket · Live Analytics Demo
      </footer>

    </div>
  );
}

export default App;
