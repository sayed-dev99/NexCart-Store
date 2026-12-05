import { Outlet } from "react-router-dom";

import AnnouncementBar from "../components/layout/AnnouncementBar";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

const MainLayout = () => {
  return (
    <div className="flex min-h-screen flex-col bg-var(--nc-bg-primary)">
      {/* Promotional announcement */}
      <AnnouncementBar />

      {/* Main navigation */}
      <Navbar />

      {/* Current route content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Shared footer */}
      <Footer />
    </div>
  );
};

export default MainLayout;
