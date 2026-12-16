
import { useState, useEffect } from "react";
import "./App.css";
import Sidebar from "./components/Sidebar";
import Footer from "./components/Footer";
import Header from "./components/Header";
import MonitoringBanner from "./components/MonitoringBanner";

import StatsGrid from "./components/stats/StatsGrid";

import CameraFeed from "./components/CameraFeed";
import RecentActivity from "./components/RecentActivity";
import DailyMovementChart from "./components/DailyMovementChart";
import SystemInfo from "./components/SystemInfo";

function App() {

  // Dashboard Statistics
  const [entries, setEntries] = useState(124);
  const [exits, setExits] = useState(86);
  const [occupancy, setOccupancy] = useState(38);

  // Monitoring Status
  const [isMonitoring, setIsMonitoring] = useState(true);

  // Recent Activities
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

  // Toggle Monitoring
  const toggleMonitoring = () => {
    setIsMonitoring((prev) => !prev);
  };

  return (

    <div className="dashboard" id="dashboard">

    
      <Sidebar />

     
      <main className="main-content">

        
        <Header />

        
        <MonitoringBanner
          isMonitoring={isMonitoring}
          onToggle={toggleMonitoring}
        />

        
        <StatsGrid
          entries={entries}
          exits={exits}
          occupancy={occupancy}
        />

       
        <section className="content-grid">

          <div id="live-monitoring">
    <CameraFeed />
  </div>

         <div id="entry-exit-logs">
  <RecentActivity activities={activities} />
</div>

        </section>

        
      <section className="bottom-grid" id="reports">

  <DailyMovementChart />

  <SystemInfo isMonitoring={isMonitoring} />

</section>

       
        <Footer />

      </main>

    </div>

  );

}

export default App;