import styles from "./Sidebar.module.css";
import { useState } from "react";
const Sidebar=()=>{
   const [activeMenu, setActiveMenu] = useState("dashboard");

    const menuItems = [
    {
      id: "dashboard",
      label: "Dashboard",
      icon: "▦",
      target: "dashboard"
    },
    {
      id: "monitoring",
      label: "Live Monitoring",
      icon: "◉",
      target: "live-monitoring"
    },
    {
      id: "logs",
      label: "Entry / Exit Logs",
      icon: "⇄",
      target: "entry-exit-logs"
    },
    {
      id: "reports",
      label: "Reports",
      icon: "▤",
      target: "reports"
    }
  ];


   const handleNavigation = (item) => {

    setActiveMenu(item.id);

    const section = document.getElementById(item.target);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }

  };


  return (

    <aside className={styles.sidebar}>

      <div className={styles.heading}>
          <h2>VisionCount</h2>
          <span>Smart Monitoring</span>
        </div>

      <div className={styles.menuHeading}>
        MAIN MENU
      </div>

      <nav className={styles.nav}>

        {menuItems.map((item) => (

          <button
            key={item.id}
            className={`${styles.navItem} ${
              activeMenu === item.id ? styles.active : ""
            }`}
            onClick={() => handleNavigation(item)}
          >

            <span>{item.icon}</span>

            {item.label}

          </button>

        ))}

      </nav>

      

      <div className={styles.sidebarBottom}>

        <div className={styles.systemCard}>

          <div className={styles.statusDot}></div>

          <div>
            <h4>System Online</h4>
            <p>Camera connected</p>
          </div>

        </div>

        <p className={styles.version}>
          Version 1.0.0
        </p>

      </div>

    </aside>

  );
};

export default Sidebar;