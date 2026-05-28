// src/pages/Assignments.js
import React, { useState } from "react";
import "./Assignment.css";
import "./AddAssignmentPopup.css";
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
  faClipboardList,
  faHistory,
  faCircleCheck,
  faTriangleExclamation,
  faCircleXmark,
  faPlus,
} from "@fortawesome/free-solid-svg-icons";

import AddAssignmentPopup from "./AddAssignmentPopup";

function Assignments() {

  const [showAssignmentPopup,
    setShowAssignmentPopup] =
    useState(false);

    const navigate = useNavigate();
  /* DATA */

  const upcomingAssignments = [
    {
      title:
        "Friction Coefficients Analysis",
      uploaded: "Oct 15, 2023",
      deadline:
        "Oct 27, 2023, 11:59 PM",
    },
  ];

  const pastAssignments = [
    {
      title: "Newton's Laws Quiz",
      closed:
        "Oct 22, 2023, 11:59 PM",
      status: "Submitted on time",
      type: "success",
    },
    {
      title: "Vectors Worksheet",
      closed:
        "Sep 12, 2023, 11:59 PM",
      status: "Submitted late",
      type: "warning",
    },
    {
      title:
        "Thermodynamics Report",
      closed:
        "Aug 30, 2023, 11:59 PM",
      status: "Not Submitted",
      type: "danger",
    },
  ];

  return (

    <div className="assignments-page">

      {/* UPCOMING */}

      {/* UPCOMING */}

        <div className="assignment-section">

          <div className="section-title">

            <FontAwesomeIcon
              icon={faClipboardList}
              className="section-icon"
            />

            <h2>Upcoming</h2>

          </div>

          {upcomingAssignments.map(
            (item, index) => (

              <div
                className="assignment-card"
                key={index}
                onClick={() =>
                  navigate("/myclass/assignment-details")
                }
              >

                <h3>{item.title}</h3>

                <div className="assignment-info-row">

                  <p>
                    Uploaded on{" "}
                    {item.uploaded}
                  </p>

                  <span className="deadline">
                    {item.deadline}
                  </span>

                </div>

              </div>

            )
          )}

        </div>

        {/* PAST */}

        <div className="assignment-section">

          <div className="section-title">

            <FontAwesomeIcon
              icon={faHistory}
              className="section-icon"
            />

            <h2>
              Past Assignments
            </h2>

          </div>

          {pastAssignments.map(
            (item, index) => (

              <div
                className="assignment-card"
                key={index}
                onClick={() =>
                  navigate("/assignment-details")
                }
              >

                <h3>{item.title}</h3>

                <p className="closed-text">
                  Closed on {item.closed}
                </p>

                <div
                  className={`status-badge ${item.type}`}
                >

                  <FontAwesomeIcon
                    icon={
                      item.type ===
                      "success"
                        ? faCircleCheck
                        : item.type ===
                          "warning"
                        ? faTriangleExclamation
                        : faCircleXmark
                    }
                  />

                  <span>
                    {item.status}
                  </span>

                </div>

              </div>

            )
          )}

</div>
      {/* FLOAT BUTTON */}

      <button
        className="floating-btn"
        onClick={() =>
          setShowAssignmentPopup(true)
        }
      >

        <FontAwesomeIcon icon={faPlus} />

      </button>

      {/* POPUP */}

      {showAssignmentPopup && (

        <AddAssignmentPopup
          setShowAssignmentPopup={
            setShowAssignmentPopup
          }
        />

      )}

    </div>

  );
}

export default Assignments;