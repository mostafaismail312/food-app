import React from "react";
import { Sidebar } from "react-pro-sidebar";
import NavBar from "./../NavBar/NavBar";
import { Outlet } from "react-router-dom";

export default function MasterLayout() {
  return (
    <>
      <div className="container">
        <div className="row">
          <div className="col-md-3">
            <Sidebar />
          </div>
          <div className="col-md-9">
            <NavBar />
            <Outlet />
          </div>
        </div>
      </div>
    </>
  );
}
