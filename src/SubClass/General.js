// src/pages/NoticeBoard.js

import React, { useRef, useState } from "react";

import {
  faPlus,
  faPaperclip,
  faXmark,
  faEraser,
  faFilePdf,
  faReply,
  faUser,
} from "@fortawesome/free-solid-svg-icons";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import "./General.css";

function General() {

  const [showPopup, setShowPopup] = useState(false);

  const [message, setMessage] = useState("");

  const [attachedFile, setAttachedFile] = useState(null);

  const fileInputRef = useRef();

  // Dummy Notices
  const notices = [
    {
      id: 1,
      name: "Prof. Sarah Jenkins",
      role: "Instructor",
      time: "2 hours ago",

      text:
        "Welcome to Week 4! Just a reminder that the midterm review session will be held this Thursday in the main auditorium.",

      file: "Ch5_Review_Notes.pdf",

      replies: [
        {
          name: "Marcus Chen",
          text:
            "Thanks for the reminder! Will the session recording also be uploaded later?",
        },
      ],
    },

    {
      id: 2,
      name: "Marcus Chen",
      role: "Student",
      time: "Yesterday",

      text:
        "Does anyone have the notes from Monday's lecture on Thermodynamics? I missed the first half.",

      file: null,

      replies: [
        {
          name: "Elena Rodriguez",
          text:
            "I uploaded them to the shared drive folder! Let me know if you can't access them.",
        },
      ],
    },

    {
      id: 3,
      name: "Dr. William Hart",
      role: "Instructor",
      time: "1 day ago",

      text:
        "Assignment 3 deadline has been extended until Friday midnight because of the server maintenance issue.",

      file: "Assignment_3_Guide.pdf",

      replies: [
        {
          name: "Sophia Lee",
          text:
            "That helps a lot. Thank you!",
        },
      ],
    },

    {
      id: 4,
      name: "Emily Carter",
      role: "Student",
      time: "2 days ago",

      text:
        "Can someone explain Question 5 from the calculus worksheet? I am confused about the integration step.",

      file: null,

      replies: [
        {
          name: "Daniel Kim",
          text:
            "I can help after class today.",
        },
      ],
    },

    {
      id: 5,
      name: "Prof. Michael Brown",
      role: "Instructor",
      time: "3 days ago",

      text:
        "Lab reports should be submitted in PDF format only. Make sure your file name includes your student ID.",

      file: "Lab_Report_Format.pdf",

      replies: [
        {
          name: "Ava Wilson",
          text:
            "Understood. Thanks for clarifying.",
        },
      ],
    },
  ];

  // Attach Button
  const handleAttachClick = () => {
    fileInputRef.current.click();
  };

  // File Change
  const handleFileChange = (e) => {

    const file = e.target.files[0];

    if (file) {
      setAttachedFile(file);
    }
  };

  // Erase Everything
  const handleErase = () => {

    setMessage("");

    setAttachedFile(null);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (

    <div className="noticeboard">

      {/* Header */}
      <div className="noticeboard-header">
        <h1>Notice Board</h1>
      </div>

      {/* Notices */}
      <div className="posts-wrapper">

        {notices.map((notice) => (

          <div
            className="post-card"
            key={notice.id}
          >

            {/* Top */}
            <div className="post-top">

              <div className="post-user">

                <div className="user-icon">
                  <FontAwesomeIcon icon={faUser} />
                </div>

                <div>

                  <h3>{notice.name}</h3>

                  <p>
                    {notice.role} • {notice.time}
                  </p>

                </div>

              </div>

            </div>

            {/* Text */}
            <p className="post-text">
              {notice.text}
            </p>

            {/* File */}
            {notice.file && (

              <div className="file-box">

                <FontAwesomeIcon
                  icon={faFilePdf}
                  className="pdf-icon"
                />

                <span>{notice.file}</span>

              </div>

            )}

            {/* Replies */}
            {notice.replies.map((reply, index) => (

              <div
                className="reply-box"
                key={index}
              >

                <div className="reply-user-icon">
                  <FontAwesomeIcon icon={faUser} />
                </div>

                <div>

                  <h4>{reply.name}</h4>

                  <p>{reply.text}</p>

                </div>

              </div>

            ))}

            {/* Actions */}
            <div className="post-actions">

              <button>
                <FontAwesomeIcon icon={faReply} />
                Reply
              </button>

            </div>

          </div>

        ))}

      </div>

      {/* Floating Button */}
      <button
        className="floating-btn"
        onClick={() => setShowPopup(true)}
      >
        <FontAwesomeIcon icon={faPlus} />
      </button>

      {/* Popup */}
      {showPopup && (

        <div className="popup-overlay">

          <div className="popup-box">

            {/* Close */}
            <button
              className="close-btn"
              onClick={() => setShowPopup(false)}
            >
              <FontAwesomeIcon icon={faXmark} />
            </button>

            <h2>Create Post</h2>

            {/* Textarea */}
            <textarea
              placeholder="Share a question or comment with the class..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />

            {/* Attached File */}
            {attachedFile && (

              <div className="attached-file">

                <FontAwesomeIcon icon={faPaperclip} />

                <span>{attachedFile.name}</span>

              </div>

            )}

            {/* Hidden Input */}
            <input
              type="file"
              ref={fileInputRef}
              className="hidden-input"
              onChange={handleFileChange}
            />

            {/* Bottom Actions */}
            <div className="popup-actions">

              <button
                className="erase-btn"
                onClick={handleErase}
              >

                <FontAwesomeIcon icon={faEraser} />

                Erase

              </button>

              <div className="right-actions">

                <button
                  className="attach-btn"
                  onClick={handleAttachClick}
                >

                  <FontAwesomeIcon icon={faPaperclip} />

                  Attach

                </button>

                <button className="post-btn">
                  Post
                </button>

              </div>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}

export default General;