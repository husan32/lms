// src/pages/AssignmentDetails.js

import React, { useState } from "react";

import "./AssignmentDetails.css";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
  faCircleInfo,
  faPaperclip,
  faFileLines,
  faDownload,
  faUpload,
  faFilter,
} from "@fortawesome/free-solid-svg-icons";

function AssignmentDetails() {

  /* ROLE */
  // change to "student" or "teacher"
  const userRole = "teacher";
  
  /* ASSIGNMENT */
  const assignment = {
    title:
      "Friction Coefficients Analysis",

    deadline:
      "Oct 27, 2023, 11:59 PM",

    instructions: `
Based on the data gathered during the "Sliding and Static Friction" lab session, provide a comprehensive analysis of the friction coefficients for the following pairs of materials:

• Steel on Steel (Dry vs. Lubricated)

• Wood on Wood

• Rubber on Concrete
    `,

    referenceType: "file",

    referenceText: `
Chapter 5 Notes:
- Static Friction
- Kinetic Friction
- Coefficient Formula
    `,

    referenceFile: {
      name: "Lab_Template_V2.pdf",
      size: "1.2 MB",
      type: "PDF Document",
    },

    submissionStatus:
      "NOT SUBMITTED",
  };

  /* FILTERS */

  const [statusFilter, setStatusFilter] =
    useState("all");

  const [sortType, setSortType] =
    useState("az");

    const [uploadedFile, setUploadedFile] =
  useState(null);

const handleFileUpload = (e) => {

  const file =
    e.target.files[0];

  if (file) {
    setUploadedFile(file);
  }

};
  /* SUBMISSIONS */

  const submissions = [
    {
      name: "Alice Johnson",
      initials: "AJ",
      status:
        "Submitted on time",
      type: "success",
      date: "Oct 25, 2023",
      time: "2:30 PM",
    },

    {
      name: "Bob Smith",
      initials: "BS",
      status: "Submitted late",
      type: "warning",
      date: "Oct 28, 2023",
      time: "9:15 AM",
    },

    {
      name: "Charlie Brown",
      initials: "CB",
      status: "Not submitted",
      type: "danger",
      date: "-",
      time: "-",
    },

    {
      name: "Diana Prince",
      initials: "DP",
      status:
        "Submitted on time",
      type: "success",
      date: "Oct 26, 2023",
      time: "10:00 AM",
    },
  ];

  /* FILTER */

  let filteredSubmissions =
    [...submissions];

  if (statusFilter !== "all") {

    filteredSubmissions =
      filteredSubmissions.filter(
        (item) =>
          item.type === statusFilter
      );

  }

  /* SORT */

  filteredSubmissions.sort((a, b) => {

    if (sortType === "az") {

      return a.name.localeCompare(
        b.name
      );

    }

    return b.name.localeCompare(
      a.name
    );

  });

  return (

    <div className="assignment-details-page">

      {/* TOP */}

      <div className="assignment-top">

        <h1>
          {assignment.title}
        </h1>

        <div className="deadline-box">

          <span className="deadline-label">
            DEADLINE
          </span>

          <div className="deadline-time">
            {assignment.deadline}
          </div>

        </div>

      </div>

      {/* INSTRUCTION */}

      <div className="detail-section">

        <div className="detail-title">

          <FontAwesomeIcon
            icon={faCircleInfo}
          />

          <h3>Instructions</h3>

        </div>

        <div className="instruction-box">

          <p>
            {assignment.instructions}
          </p>

        </div>

      </div>

      {/* REFERENCE */}

      <div className="detail-section">

        <div className="detail-title">

          <FontAwesomeIcon
            icon={faPaperclip}
          />

          <h3>
            Reference Materials
          </h3>

        </div>

        {assignment.referenceType ===
        "file" ? (

          <div className="reference-file">

            <div className="reference-left">

              <div className="file-icon-box">

                <FontAwesomeIcon
                  icon={faFileLines}
                />

              </div>

              <div>

                <h4>
                  {
                    assignment
                      .referenceFile.name
                  }
                </h4>

                <p>

                  {
                    assignment
                      .referenceFile.size
                  }

                  {" • "}

                  {
                    assignment
                      .referenceFile.type
                  }

                </p>

              </div>

            </div>

            <button className="download-btn">

              <FontAwesomeIcon
                icon={faDownload}
              />

            </button>

          </div>

        ) : (

          <div className="reference-text-box">

            <p>
              {
                assignment.referenceText
              }
            </p>

          </div>

        )}

      </div>

      {/* STUDENT */}

      {userRole === "student" && (

        <>
          {/* SUBMISSION */}

        <div className="detail-section">

        <div className="detail-title">

            <FontAwesomeIcon
            icon={faUpload}
            />

            <h3>Submission</h3>

        </div>

        <div className="submission-box">

            <p>
            Drag and drop your file
            </p>

            {/* HIDDEN INPUT */}

            <input
            type="file"
            id="assignmentFile"
            hidden
            onChange={handleFileUpload}
            />

            {/* BUTTON */}

            <button
            className="upload-btn"
            onClick={() =>
                document
                .getElementById(
                    "assignmentFile"
                )
                .click()
            }
            >

            Upload Files

            </button>

            {/* FILE NAME */}

            {uploadedFile && (

            <div className="uploaded-file-name">

                {uploadedFile.name}

            </div>

            )}

        </div>

        </div>

          {/* SUBMIT */}

          <div className="submit-section">

            <button className="submit-btn">
              Submit Assignment
            </button>

            <p>
              By clicking submit, you
              agree that this is your
              own original work in
              accordance with the
              university's academic
              integrity policy.
            </p>

          </div>

          {/* STATUS */}

          <div className="status-footer">

            <span>
              Submission Status
            </span>

            <div className="status-tag">
              {
                assignment.submissionStatus
              }
            </div>

          </div>

        </>
      )}

      {/* TEACHER */}

      {userRole === "teacher" && (

        <div className="teacher-submission-section">

          {/* HEADER */}

          <div className="teacher-top">

            <h2>
              Student Submissions
            </h2>

            <div className="filter-row">

              {/* STATUS FILTER */}

              <div className="filter-box">

                <FontAwesomeIcon
                  icon={faFilter}
                />

                <select
                  value={statusFilter}
                  onChange={(e) =>
                    setStatusFilter(
                      e.target.value
                    )
                  }
                >

                  <option value="all">
                    All
                  </option>

                  <option value="success">
                    Submitted on time
                  </option>

                  <option value="warning">
                    Submitted late
                  </option>

                  <option value="danger">
                    Not submitted
                  </option>

                </select>

              </div>

              {/* SORT */}

              <div className="filter-box">

                <span>
                  Filter By
                </span>

                <select
                  value={sortType}
                  onChange={(e) =>
                    setSortType(
                      e.target.value
                    )
                  }
                >

                  <option value="az">
                    Name (A-Z)
                  </option>

                  <option value="za">
                    Name (Z-A)
                  </option>

                </select>

              </div>

            </div>

          </div>

          {/* TABLE */}

          <div className="submission-table">

            {/* HEADER */}

            <div className="table-header">

              <div>
                STUDENT NAME
              </div>

              <div>STATUS</div>

              <div>
                SUBMISSION DATE
              </div>

              <div>
                SUBMISSION TIME
              </div>

            </div>

            {/* ROWS */}

            {filteredSubmissions.map(
              (item, index) => (

                <div
                  className="table-row"
                  key={index}
                >

                  {/* NAME */}

                  <div className="student-name">

                    <div className="student-avatar">
                      {item.initials}
                    </div>

                    <span>
                      {item.name}
                    </span>

                  </div>

                  {/* STATUS */}

                  <div>

                    <div
                      className={`table-status ${item.type}`}
                    >
                      {item.status}
                    </div>

                  </div>

                  {/* DATE */}

                  <div>
                    {item.date}
                  </div>

                  {/* TIME */}

                  <div>
                    {item.time}
                  </div>

                </div>

              )
            )}

          </div>

        </div>

      )}

    </div>

  );
}

export default AssignmentDetails;