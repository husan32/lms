// src/components/AddAssignmentPopup.js

import React, {
  useState,
  useEffect,
  useRef,
} from "react";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import "./AddAssignmentPopup.css";
import {
  faCalendarDays,
  faChevronUp,
  faChevronDown,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";

function AddAssignmentPopup({
  setShowAssignmentPopup,
}) {

  const timePopupRef = useRef(null);

  /* REFERENCE */

  const [referenceType, setReferenceType] =
    useState("text");

  const [selectedFile, setSelectedFile] =
    useState(null);

  /* DATE */

  const today = new Date();

  const minDate = today
    .toISOString()
    .split("T")[0];

  const [selectedDate, setSelectedDate] =
    useState(minDate);

  /* TIME */

  const [showTimePopup, setShowTimePopup] =
    useState(false);

  const [hour, setHour] =
    useState(11);

  const [minute, setMinute] =
    useState(59);

  const [period, setPeriod] =
    useState("PM");

  /* CLOSE TIME POPUP */

  useEffect(() => {

    const handleClickOutside = (e) => {

      if (
        timePopupRef.current &&
        !timePopupRef.current.contains(
          e.target
        )
      ) {

        setShowTimePopup(false);

      }

    };

    document.addEventListener(
      "mousedown",
      handleClickOutside
    );

    return () => {

      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );

    };

  }, []);

  /* TIME FUNCTIONS */

  const increaseHour = () => {

    setHour((prev) =>
      prev === 12 ? 1 : prev + 1
    );

  };

  const decreaseHour = () => {

    setHour((prev) =>
      prev === 1 ? 12 : prev - 1
    );

  };

  const increaseMinute = () => {

    setMinute((prev) =>
      prev === 59 ? 0 : prev + 1
    );

  };

  const decreaseMinute = () => {

    setMinute((prev) =>
      prev === 0 ? 59 : prev - 1
    );

  };

  /* INPUT */

  const handleHourInput = (e) => {

    let value = e.target.value;

    if (value === "") {
      setHour("");
      return;
    }

    value = Number(value);

    if (value >= 1 && value <= 12) {
      setHour(value);
    }

  };

  const handleMinuteInput = (e) => {

    let value = e.target.value;

    if (value === "") {
      setMinute("");
      return;
    }

    value = Number(value);

    if (value >= 0 && value <= 59) {
      setMinute(value);
    }

  };

  return (

    <div className="assignment-popup-overlay">

      <div className="assignment-popup">

        {/* HEADER */}
        <div className="popup-header">
          <h1>
            Create Assignment
          </h1>
          <button
            className="close-popup-btn"
            onClick={() =>setShowAssignmentPopup(false)}
          >
            <FontAwesomeIcon icon={faXmark}/>
          </button>
        </div>

        {/* TITLE */}
        <div className="popup-section">
          <label><h3>Assignment Title</h3></label>
          <input
            type="text"
            placeholder="e.g., C programming"
          />
        </div>
        
            {/* INSTRUCTION */}
            <div className="popup-section">
            <label><h3>Detailed Instructions</h3></label>
            <textarea
                placeholder="Provide clear expectations, grading rubrics, and necessary context..."
                rows="4"
            />
            </div>

        {/* REFERENCE */}
        <div className="popup-section">
          <div className="popup-top-row">
            <h3>Reference Materials</h3>
          </div>

          <div className="reference-tabs">

            <button
              className={
                referenceType === "text"
                  ? "active-tab"
                  : ""
              }
              onClick={() =>
                setReferenceType("text")
              }
            >
              Text Reference
            </button>

            <button
              className={
                referenceType === "file"
                  ? "active-tab"
                  : ""
              }
              onClick={() =>
                setReferenceType("file")
              }
            >
              File Reference
            </button>

          </div>

          {referenceType === "text" ? (

            <textarea
              className="reference-textarea"
              placeholder="Type or paste reference material here..."
            />

          ) : (

            <div className="file-upload-box">

              <input
                type="file"
                id="fileUpload"
                hidden
                onChange={(e) =>
                  setSelectedFile(
                    e.target.files[0]
                  )
                }
              />

              <label
                htmlFor="fileUpload"
                className="upload-btn"
              >
                Upload File
              </label>

              {selectedFile && (

                <p className="file-name">
                  {selectedFile.name}
                </p>

              )}

            </div>

          )}

        </div>

{/* SCHEDULING */}
<div className="popup-section">
  <h3>Scheduling</h3>

  <div className="popup-box">
    <div className="date-time-row">

      {/* DATE */}
      <div className="date-time-field">
        <label>Due Date</label>

        <div className="input-icon-box">
          <FontAwesomeIcon
            icon={faCalendarDays}
            className="input-icon"
          />

          <input
            type="date"
            min={minDate}
            value={selectedDate}
            onChange={(e) =>
              setSelectedDate(e.target.value)
            }
            className="styled-input"
          />
        </div>
      </div>

      {/* TIME */}
      <div className="date-time-field">
        <label>Time</label>

        <div
          className="input-icon-box time-click"
          onClick={() =>
            setShowTimePopup((prev) => !prev)
          }
        >
          <span className="time-display">
            {String(hour).padStart(2, "0")}:
            {String(minute).padStart(2, "0")}{" "}
            {period}
          </span>
        </div>

        {/* TIME POPUP */}
        {showTimePopup && (
          <div className="time-popup" ref={timePopupRef}>
            {/* HOUR */}
            <div className="time-control">
              <button onClick={increaseHour}>
                <FontAwesomeIcon icon={faChevronUp} />
              </button>

              <input
                type="number"
                value={hour}
                onChange={handleHourInput}
              />

              <button onClick={decreaseHour}>
                <FontAwesomeIcon icon={faChevronDown} />
              </button>
            </div>

            <span className="time-separator">:</span>

            {/* MINUTE */}
            <div className="time-control">
              <button onClick={increaseMinute}>
                <FontAwesomeIcon icon={faChevronUp} />
              </button>

              <input
                type="number"
                value={minute}
                onChange={handleMinuteInput}
              />

              <button onClick={decreaseMinute}>
                <FontAwesomeIcon icon={faChevronDown} />
              </button>
            </div>

            {/* AM/PM */}
            <div className="ampm-toggle">
              <button
                className={period === "AM" ? "active-period" : ""}
                onClick={() => setPeriod("AM")}
              >
                AM
              </button>

              <button
                className={period === "PM" ? "active-period" : ""}
                onClick={() => setPeriod("PM")}
              >
                PM
              </button>
            </div>
          </div>
        )}
      </div>

    </div>
  </div>
</div>
        
        {/* ACTIONS */}

        <div className="popup-actions">

          <button
            className="cancel-btn"
            onClick={() =>
              setShowAssignmentPopup(false)
            }
          >
            Cancel
          </button>

          <button className="create-btn">
            Create Assignment
          </button>

        </div>

      </div>

    </div>

  );
}

export default AddAssignmentPopup;