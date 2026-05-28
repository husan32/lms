// Test.js

import React, { useState } from "react";
import "./Test.css";
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
  faClipboardList,
  faHistory,
  faCircleCheck,
  faTriangleExclamation,
  faPlus,
  faCalendarDays,
  faClock,
  faEllipsisVertical,
  faPenToSquare,
  faTrash,
} from "@fortawesome/free-solid-svg-icons";

const upcomingTests = [
  {
    id: 1,
    title: "Midterm Examination",
    description:
      "Comprehensive assessment covering classical mechanics, kinematics, and introductory thermodynamics.",
    schedule: "Oct 12, 9:00 AM",
    due: "Oct 15, 11:59 PM",
    duration: "60 Minutes Limit",
  },
  {
    id: 2,
    title: "Thermodynamics Assignment",
    description:
      "Solve numerical problems related to heat transfer and gas laws.",
    schedule: "Oct 18, 2:00 PM",
    due: "Oct 20, 10:00 PM",
    duration: "45 Minutes Limit",
  },
];

const pastTests = [
  {
    id: 1,
    title: "Kinematics Quiz",
    description: "Short quiz on 1D and 2D motion concepts.",
    duration: "20 Minutes Limit",
    submitted: "Sep 28",
    result: "95/100",
    attempted: true,
  },
  {
    id: 2,
    title: "Newton Laws Quiz",
    description: "Assessment on force, friction, and motion laws.",
    duration: "25 Minutes Limit",
    submitted: "Sep 22",
    result: "88/100",
    attempted: true,
  },
  {
    id: 3,
    title: "Vectors Assignment",
    description: "Problems based on vector resolution and applications.",
    duration: "30 Minutes Limit",
    result: "Not Attempted",
    attempted: false,
  },
];

const Test = () => {
  const [activeMenu, setActiveMenu] = useState(null);

  const navigate = useNavigate();

const AddTest = () => {
  navigate("/myclass/add-test");
};
  

  const handleEdit = (id) => {
    console.log("Edit Test", id);
  };

  const handleDelete = (id) => {
    console.log("Delete Test", id);
  };

  return (
    <div className="test-page">
      {/* Upcoming Tests */}
      <div className="section-heading">
        <FontAwesomeIcon icon={faClipboardList} />
        <span>Upcoming Tests</span>
      </div>

      {upcomingTests.map((test) => (
        <div className="test-card upcoming-card" key={test.id}>
          <div className="card-top">
            <div className="menu-wrapper">
              <FontAwesomeIcon
                icon={faEllipsisVertical}
                className="menu-icon"
                onClick={() =>
                  setActiveMenu(
                    activeMenu === test.id ? null : test.id
                  )
                }
              />

              {activeMenu === test.id && (
                <div className="popup-menu">
                  <div
                    className="popup-item"
                    onClick={() => handleEdit(test.id)}
                  >
                    <FontAwesomeIcon icon={faPenToSquare} />
                    <span>Edit</span>
                  </div>

                  <div
                    className="popup-item delete"
                    onClick={() => handleDelete(test.id)}
                  >
                    <FontAwesomeIcon icon={faTrash} />
                    <span>Delete</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          <h2>{test.title}</h2>

          <p>{test.description}</p>

          <div className="details-row">
            <div className="detail-item">
              <FontAwesomeIcon icon={faCalendarDays} />
              <span>Scheduled: {test.schedule}</span>
            </div>

            <div className="detail-item due-item">
              <FontAwesomeIcon icon={faCircleCheck} />
              <span>Due: {test.due}</span>
            </div>
          </div>

          <div className="detail-item duration">
            <FontAwesomeIcon icon={faClock} />
            <span>{test.duration}</span>
          </div>

          <button className="primary-btn">
            Start Assessment
          </button>
        </div>
      ))}

      {/* Past Tests */}
      <div className="section-heading">
        <FontAwesomeIcon icon={faHistory} />
        <span>Past Tests</span>
      </div>

      {pastTests.map((test) => (
        <div className="test-card completed-card" key={test.id}>
          <div className="card-top"></div>

          <h2>{test.title}</h2>

          <p>{test.description}</p>

          <div className="detail-item">
            <FontAwesomeIcon icon={faClock} />
            <span>{test.duration}</span>
          </div>

          {test.attempted && (
            <div className="detail-item">
              <FontAwesomeIcon icon={faCircleCheck} />
              <span>Submitted: {test.submitted}</span>
            </div>
          )}

          <div
            className={`result ${
              test.attempted
                ? "success-text"
                : "danger-text"
            }`}
          >
            <FontAwesomeIcon
              icon={
                test.attempted
                  ? faCircleCheck
                  : faTriangleExclamation
              }
            />

            <span>
              {test.attempted
                ? `Grade: ${test.result}`
                : "Not Attempted"}
            </span>
          </div>

          <button className="secondary-btn">
            {test.attempted
              ? "Review Submission"
              : "View Details"}
          </button>
        </div>
      ))}

      {/* Floating Button */}
      <button className="floating-btn" onClick={AddTest}>
        <FontAwesomeIcon icon={faPlus} />
      </button>
    </div>
  );
};

export default Test;