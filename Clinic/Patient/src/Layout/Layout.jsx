import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../Components/Navbar/Navbar";
import Footer from "../Components/Footer/Footer";

const Layout = ({ children }) => {
  return (
    <div className="layout-container">
      <Navbar />
      <main className="content">
        {children} {/* Instead of <Outlet /> */}
      </main>
      <Footer />
    </div>
  );
};


export default Layout;
