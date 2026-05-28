// src/pages/MyClasses.js

import React from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
  faUsers,
} from "@fortawesome/free-solid-svg-icons";

import "./MyClasses.css";

function MyClasses() {

  const classes = [1, 2, 3, 4, 5];

  return (

    <div className="myclasses-page">

      {/* HEADER */}

      <div className="myclasses-header">

        <h1 className="myclasses-heading">
          Welcome back, Husan.
        </h1>

        <p className="myclasses-subtitle">
          Here are your active classes.
        </p>

      </div>

      {/* TOP BAR */}

      <div className="myclasses-topbar">

        <div className="myclasses-title">
          Your Classes
        </div>

        <div className="myclasses-sortbar">

          <div className="myclasses-sortlabel">
            Sort by:-
          </div>

          <div className="myclasses-sortwrapper">

            <select
              name="sort"
              id="sort"
            >

              <option>
                Name(A-Z)
              </option>

              <option>
                Name(Z-A)
              </option>

              <option>
                Role(Teacher First)
              </option>

              <option>
                Role(Student First)
              </option>

            </select>

          </div>

        </div>

      </div>

      {/* CARDS */}

      <div className="myclasses-grid">

        {classes.map((item, index) => (

          <Link
            to="/myclass"
            className="myclasses-link"
            key={index}
          >

            <div className="myclasses-card">

              {/* CARD HEADER */}

              <div className="myclasses-cardheader">

                <div className="myclasses-cardicon">
                  CI
                </div>

                <span className="myclasses-capsule">
                  Student
                </span>

              </div>

              {/* CARD BODY */}

              <h3 className="myclasses-cardtitle">
                Calculus I
              </h3>

              <p className="myclasses-teacher">
                Prof. Ram Shilpakar
              </p>

              <hr />

              <p className="myclasses-students">

                <span className="myclasses-studenticon">

                  <FontAwesomeIcon
                    icon={faUsers}
                  />

                </span>

                32 Students

              </p>

            </div>

          </Link>

        ))}

      </div>

    </div>
  );
}

export default MyClasses;