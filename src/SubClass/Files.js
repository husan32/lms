// src/pages/modules/Files.js

import React, {
  useState,
  useEffect,
  useRef,
} from "react";

import {
  faFile,
  faEllipsisVertical,
  faPlus,
  faDownload,
  faTrash,
  faPen,
} from "@fortawesome/free-solid-svg-icons";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import "./Files.css";

function Files() {

  const [activeMenu, setActiveMenu] =
    useState(null);

  const menuRef = useRef(null);

  const files = [1, 2, 3, 4, 5, 6, 7, 8];

  /* CLOSE POPUP WHEN CLICKING OUTSIDE */

  useEffect(() => {

    function handleClickOutside(event) {

      if (
        menuRef.current &&
        !menuRef.current.contains(event.target)
      ) {
        setActiveMenu(null);
      }
    }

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

  return (
    <div className="modules-page">

      {/* TOP */}
      <div className="modules-top">
        <h2>Resources</h2>
        <div className="sort-box">
          <span>Sort by:</span>
          <select>
            <option>Newest First</option>
            <option>Oldest First</option>
            <option>Largest First</option>
            <option>Smallest First</option>
          </select>
        </div>
      </div>

      {/* GRID */}
      <div className="module-grid">

        {files.map((file, index) => (

          <div
            className="module-card"
            key={index}
          >

            {/* TOP */}

            <div className="module-card-top">

              <div className="module-icon-box">

                <FontAwesomeIcon
                  icon={faFile}
                  className="file-icon"
                />

              </div>

              {/* MENU */}

              <div
                className="menu-wrapper"
                ref={menuRef}
              >

                <button
                  className="dots-btn"
                  onClick={() =>
                    setActiveMenu(
                      activeMenu === index
                        ? null
                        : index
                    )
                  }
                >

                  <FontAwesomeIcon
                    icon={faEllipsisVertical}
                  />

                </button>

                {/* POPUP */}

                {activeMenu === index && (

                  <div className="popup-menu">

                    <button>

                      <FontAwesomeIcon
                        icon={faDownload}
                      />

                      Download

                    </button>

                    <button>

                      <FontAwesomeIcon
                        icon={faPen}
                      />

                      Rename

                    </button>

                    <button className="delete-btn">

                      <FontAwesomeIcon
                        icon={faTrash}
                      />

                      Delete

                    </button>

                  </div>

                )}

              </div>

            </div>

            {/* TEXT */}

            <h3>
              Introduction to Mechanics
            </h3>

            <p>
              Oct 12, 2023 • 2.4 MB
            </p>

          </div>

        ))}

      </div>

      {/* FLOAT BUTTON */}

      <button className="floating-btn">

        <FontAwesomeIcon icon={faPlus} />

      </button>

    </div>
  );
}

export default Files;