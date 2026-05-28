// JoinClassModal.jsx
import React from "react";
import "./CreateClass.css";

const JoinClassModal = ({ closeModal }) => {
  return (
    <div className="modal-overlay">
      <div className="modal-container join-modal">

        {/* Header */}
        <div className="modal-header">

          <h2>Join Class</h2>

          <button
            className="close-btn"
            onClick={closeModal}
          >
            ×
          </button>
        </div>

        {/* Body */}
        <div className="modal-body">

          <div className="join-description">
            Enter the unique Class ID provided by your instructor
            to enroll in a new course.
          </div>

          <div className="input-group join-input">
            <label>Class ID</label>

            <input
              type="text"
              placeholder="e.g., ABC-123-XYZ"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="modal-footer">

          <button
            className="cancel-btn"
            onClick={closeModal}
          >
            Cancel
          </button>

          <button className="join-btn">
            Join Class →
          </button>
        </div>
      </div>
    </div>
  );
};

export default JoinClassModal;