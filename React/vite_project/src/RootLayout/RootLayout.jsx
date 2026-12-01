import React from "react";
import { Outlet } from "react-router-dom";
import Navigation from "../Navigation/Navigation";
import "./RootLayout.css";

const RootLayout = () => {
  return (
    <div className="app-layout">
      <aside className="app-sidebar">
        <div className="sidebar-brand">
          <div className="sidebar-logo">S</div>
          <div>
            <h2>SOHIL HUB</h2>
            <span>DEVELOPER SPACE</span>
          </div>
        </div>

        <Navigation />

        <div className="sidebar-footer">
          <span className="online-dot"></span>
          All Systems Operational
        </div>
      </aside>

      <main className="app-main">
        <header className="main-topbar">
          <div>
            <h2>Workspace</h2>
            <p>Manage your learning and projects</p>
          </div>
          <div className="topbar-profile">
            <span>👨‍💻</span>
            <strong>Developer</strong>
          </div>
        </header>

        <div className="main-content">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default RootLayout;