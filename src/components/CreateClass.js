// CreateClassModal.jsx
import React, { useState } from "react";
import "./CreateClass.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faShieldHalved,
    faIdCard,
} from "@fortawesome/free-solid-svg-icons";

const CreateClassModal = ({ closeModal }) => {
  const [commentPermission, setCommentPermission] = useState(false);
  const [fileSharing, setFileSharing] = useState(false);

  return (
    <div className="modal-overlay">
      <div className="modal-container">

        {/* Header */}
        <div className="modal-header">
          <div>
            <h2>Create New Class</h2>

            <p>
              Configure the foundational settings for your new
              academic module.
            </p>
          </div>

          <button
            className="close-btn"
            onClick={closeModal}
          >
            ×
          </button>
        </div>

        {/* Body */}
        <div className="modal-body">

          <div className="section-title">
            <span className="section-icon"><FontAwesomeIcon icon={faIdCard} /></span>
            <h3>Class Identity</h3>
          </div>

          <div className="form-row">

            <div className="input-group large">
              <label>
                Class Name <span>*</span>
              </label>

              <input
                type="text"
                placeholder="e.g. Introduction to Computer Science"
              />
            </div>

            <div className="input-group small">
              <label>
                Shortform <span>*</span>
              </label>

              <input
                type="text"
                placeholder="e.g. CS101"
              />
            </div>
          </div>

          <hr />

          <div className="section-title">
            <span className="section-icon"><FontAwesomeIcon icon={faShieldHalved} /></span>
            <h3>Default Permissions</h3>
          </div>

          {/* Permission 1 */}
          <div className="permission-card">

            <div className="permission-info">
              <h4>Comment Permission</h4>

              <p>
                Allow students to post comments on announcements
                and modules.
              </p>
            </div>

            <label className="switch">
              <input
                type="checkbox"
                checked={commentPermission}
                onChange={() =>
                  setCommentPermission(!commentPermission)
                }
              />

              <span className="slider"></span>
            </label>
          </div>

          {/* Permission 2 */}
          <div className="permission-card">

            <div className="permission-info">
              <h4>File Sharing</h4>

              <p>
                Enable peer-to-peer file sharing within discussion
                boards.
              </p>
            </div>

            <label className="switch">
              <input
                type="checkbox"
                checked={fileSharing}
                onChange={() =>
                  setFileSharing(!fileSharing)
                }
              />

              <span className="slider"></span>
            </label>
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

          <button className="create-btn">
            Create Class →
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreateClassModal;