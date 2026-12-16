import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [entries, setEntries] = useState(124);
  const [exits, setExits] = useState(86);
  const [occupancy, setOccupancy] = useState(38);

  const [isMonitoring, setIsMonitoring] = useState(true);

  const [activities, setActivities] = useState([
    { id: 1, type: "Entry", time: "11:42:10 AM" },
    { id: 2, type: "Exit", time: "11:40:32 AM" },
    { id: 3, type: "Entry", time: "11:38:15 AM" },
    { id: 4, type: "Entry", time: "11:35:48 AM" },
    { id: 5, type: "Exit", time: "11:30:21 AM" },
  ]);

  // Demo simulation of real-time people counting
  useEffect(() => {
    if (!isMonitoring) return;

    const interval = setInterval(() => {
      const isEntry = Math.random() > 0.5;

      const now = new Date().toLocaleTimeString();

      if (isEntry) {
        setEntries((prev) => prev + 1);
        setOccupancy((prev) => prev + 1);
      } else {
        setExits((prev) => prev + 1);

        setOccupancy((prev) => Math.max(0, prev - 1));
      }

      setActivities((prev) => [
        {
          id: Date.now(),
          type: isEntry ? "Entry" : "Exit",
          time: now,
        },
        ...prev,
      ].slice(0, 8));

    }, 8000);

    return () => clearInterval(interval);

  }, [isMonitoring]);

  return (
    <div className="dashboard">

      {/* Sidebar */}

      <aside className="sidebar">

        <div className="logo">
          <div className="logo-icon">👁</div>

          <div>
            <h2>VisionCount</h2>
            <span>Smart Monitoring</span>
          </div>
        </div>

        <div className="menu-heading">
          MAIN MENU
        </div>

        <nav>
          <a className="active">
            <span>▦</span> Dashboard
          </a>

          <a>
            <span>◉</span> Live Monitoring
          </a>

          <a>
            <span>⇄</span> Entry / Exit Logs
          </a>

          <a>
            <span>▤</span> Reports
          </a>

        </nav>

        <div className="sidebar-bottom">

          <div className="system-card">
            <div className="status-dot"></div>

            <div>
              <h4>System Online</h4>
              <p>Camera connected</p>
            </div>
          </div>

          <p className="version">Version 1.0.0</p>

        </div>

      </aside>


      {/* Main Content */}

      <main className="main-content">

        {/* Header */}

        <header className="header">

          <div>
            <h1>Dashboard Overview</h1>

            <p>
              Monitor people movement inside your building.
            </p>
          </div>

          <div className="header-right">

            <div className="date">
              {new Date().toLocaleDateString("en-IN", {
                day: "2-digit",
                month: "short",
                year: "numeric",
              })}
            </div>

            <div className="profile">
              AD
            </div>

          </div>

        </header>


        {/* Monitoring Status */}

        <section className="monitor-banner">

          <div className="monitor-info">

            <div className="live-indicator"></div>

            <div>
              <h3>
                {isMonitoring
                  ? "Monitoring Active"
                  : "Monitoring Paused"}
              </h3>

              <p>
                Camera 01 · IT Building Main Gate
              </p>
            </div>

          </div>

          <button
            className={isMonitoring ? "pause-btn" : "start-btn"}
            onClick={() => setIsMonitoring(!isMonitoring)}
          >
            {isMonitoring ? "Ⅱ Pause Monitoring" : "▶ Start Monitoring"}
          </button>

        </section>


        {/* Statistics Cards */}

        <section className="stats-grid">

          <div className="stat-card">

            <div className="stat-top">
              <span>Total Entries</span>
              <div className="stat-icon green">↗</div>
            </div>

            <h2>{entries}</h2>

            <p className="positive">
              People entered today
            </p>

          </div>


          <div className="stat-card">

            <div className="stat-top">
              <span>Total Exits</span>
              <div className="stat-icon red">↙</div>
            </div>

            <h2>{exits}</h2>

            <p className="negative">
              People exited today
            </p>

          </div>


          <div className="stat-card highlight-card">

            <div className="stat-top">
              <span>Current Occupancy</span>
              <div className="stat-icon blue">♟</div>
            </div>

            <h2>{occupancy}</h2>

            <p>
              People currently inside
            </p>

          </div>


          <div className="stat-card">

            <div className="stat-top">
              <span>Total Movement</span>
              <div className="stat-icon purple">⇄</div>
            </div>

            <h2>{entries + exits}</h2>

            <p>
              Combined entry and exit count
            </p>

          </div>

        </section>


        {/* Camera and Activity */}

        <section className="content-grid">


          {/* Camera Section */}

          <div className="panel camera-panel">

            <div className="panel-heading">

              <div>
                <h3>Live Camera Feed</h3>
                <p>IT Building Main Gate</p>
              </div>

              <span className="camera-status">
                ● LIVE
              </span>

            </div>


            <div className="camera-screen">

              <div className="camera-placeholder">

                <div className="camera-symbol">
                  📹
                </div>

                <h3>Camera Feed</h3>

                <p>
                  Waiting for camera connection
                </p>

                <span>
                  CAMERA 01
                </span>

              </div>

              <div className="camera-overlay">
                <span>CAM 01</span>
                <span>ANONYMOUS COUNTING</span>
              </div>

            </div>


            <div className="camera-footer">

              <div>
                <span className="small-dot"></span>
                Camera Status: Connected
              </div>

              <div>
                Counting Mode: Anonymous
              </div>

            </div>

          </div>


          {/* Recent Activity */}

          <div className="panel activity-panel">

            <div className="panel-heading">

              <div>
                <h3>Recent Activity</h3>
                <p>Latest detected movements</p>
              </div>

              <button className="view-btn">
                View All
              </button>

            </div>


            <div className="activity-list">

              {activities.map((activity) => (

                <div className="activity-item" key={activity.id}>

                  <div
                    className={
                      activity.type === "Entry"
                        ? "activity-icon entry"
                        : "activity-icon exit"
                    }
                  >
                    {activity.type === "Entry" ? "↗" : "↙"}
                  </div>

                  <div className="activity-details">

                    <h4>Person {activity.type}</h4>

                    <p>{activity.time}</p>

                  </div>

                  <span
                    className={
                      activity.type === "Entry"
                        ? "entry-label"
                        : "exit-label"
                    }
                  >
                    {activity.type}
                  </span>

                </div>

              ))}

            </div>

          </div>

        </section>


        {/* Bottom Section */}

        <section className="bottom-grid">


          {/* Daily Statistics */}

          <div className="panel chart-panel">

            <div className="panel-heading">

              <div>
                <h3>Daily Movement Statistics</h3>
                <p>Illustrative hourly movement data</p>
              </div>

              <span className="today-label">
                TODAY
              </span>

            </div>


            <div className="chart">

              {[
                { time: "9 AM", value: 35 },
                { time: "10 AM", value: 65 },
                { time: "11 AM", value: 90 },
                { time: "12 PM", value: 55 },
                { time: "1 PM", value: 40 },
                { time: "2 PM", value: 75 },
                { time: "3 PM", value: 50 },
              ].map((item, index) => (

                <div className="chart-column" key={index}>

                  <div
                    className="chart-bar"
                    style={{ height: `${item.value}%` }}
                  ></div>

                  <span>{item.time}</span>

                </div>

              ))}

            </div>

            <div className="chart-legend">
              <span></span>
              People movement (illustrative)
            </div>

          </div>


          {/* System Information */}

          <div className="panel system-panel">

            <div className="panel-heading">
              <div>
                <h3>System Information</h3>
                <p>Monitoring configuration</p>
              </div>
            </div>


            <div className="system-row">
              <span>Camera ID</span>
              <strong>CAM-001</strong>
            </div>

            <div className="system-row">
              <span>Location</span>
              <strong>IT Building</strong>
            </div>

            <div className="system-row">
              <span>Detection Mode</span>
              <strong>Head Counting</strong>
            </div>

            <div className="system-row">
              <span>Recognition</span>
              <strong>Disabled</strong>
            </div>

            <div className="system-row">
              <span>Monitoring</span>

              <strong className="online-text">
                {isMonitoring ? "Active" : "Paused"}
              </strong>

            </div>

          </div>

        </section>


        {/* Footer */}

        <footer>
          VisionCount © 2026 | Anonymous People Counting System
        </footer>

      </main>

    </div>
  );
}

export default App;