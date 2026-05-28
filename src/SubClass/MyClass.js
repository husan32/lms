import React from "react";
import { NavLink, Outlet } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
  faArrowLeft,
} from "@fortawesome/free-solid-svg-icons";

import "./MyClass.css";

function MyClass() {
  return (
    <div className="myclass">

      <div className="course-header">
        <button
          className="back-btn"
          onClick={() => window.history.back()}
        >
          <FontAwesomeIcon icon={faArrowLeft} />
        </button>
        <h1 className="course-title">Calculus I</h1>
      </div>

      {/* TOP NAVIGATION */}
      <div className="course-nav">

        <NavLink to="/myclass" end>
          General
        </NavLink>

        <NavLink to="/myclass/files">
          Files
        </NavLink>

        <NavLink to="/myclass/assignment">
          Assignment
        </NavLink>

        <NavLink to="/myclass/tests">
          Tests
        </NavLink>

      </div>

      {/* ROUTED CONTENT (ONLY ONE PLACE) */}
      <div className="course-content">
        <Outlet />
      </div>

    </div>
  );
}

export default MyClass;