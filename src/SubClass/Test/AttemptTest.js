// AttemptTest.js

import React, { useEffect, useMemo, useState } from "react";
import "./AttemptTest.css";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
  faClock,
  faXmark,
  faArrowLeft,
  faArrowRight,
  faCheck,
  faCircle,
} from "@fortawesome/free-solid-svg-icons";

const BASE_QUESTIONS = [
  {
    question:
      "What is the primary difference between an Array and a Linked List?",
    options: [
      "Arrays use contiguous memory; Linked Lists use scattered memory connected by pointers.",
      "Arrays can only store integers; Linked Lists can store any data type.",
      "Arrays are dynamic in size; Linked Lists are fixed in size.",
      "Arrays are always faster than Linked Lists.",
    ],
  },
  {
    question:
      "Which data structure uses LIFO (Last In First Out)?",
    options: ["Queue", "Tree", "Stack", "Graph"],
  },
];

const AttemptTest = () => {
  // 20 Questions
  const questions = useMemo(() => {
    return Array.from({ length: 20 }, (_, index) => {
      const item = BASE_QUESTIONS[index % 2];

      return {
        id: index + 1,
        question: item.question,
        options: item.options,
      };
    });
  }, []);

  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [currentQuestion, setCurrentQuestion] = useState(0);

  // 60 Minute Timer
  const [timeLeft, setTimeLeft] = useState(60 * 60);

  const questionsPerPage = 10;

  const currentPage = Math.floor(
    currentQuestion / questionsPerPage
  );

  const pageQuestions = questions.slice(
    currentPage * questionsPerPage,
    currentPage * questionsPerPage + questionsPerPage
  );

  // TIMER
  useEffect(() => {
    if (timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  // FORMAT TIME
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);

    const secs = seconds % 60;

    return `${String(mins).padStart(2, "0")}:${String(
      secs
    ).padStart(2, "0")}`;
  };

  // SELECT OPTION
  const handleSelectOption = (
    questionId,
    optionIndex
  ) => {
    setSelectedAnswers((prev) => {
      // Unselect if clicked again
      if (prev[questionId] === optionIndex) {
        const updated = { ...prev };

        delete updated[questionId];

        return updated;
      }

      return {
        ...prev,
        [questionId]: optionIndex,
      };
    });
  };

  // QUESTION CLICK
  const handleQuestionClick = (index) => {
    setCurrentQuestion(index);

    const element = document.getElementById(
      `question-${index}`
    );

    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }
  };

  // NEXT PAGE
  const handleNextPage = () => {
    if (currentPage < 1) {
      setCurrentQuestion(
        (currentPage + 1) * questionsPerPage
      );

      const content =
        document.querySelector(".question-content");

      if (content) {
        content.scrollTo({
          top: 0,
          behavior: "smooth",
        });
      }
    }
  };

  // PREVIOUS PAGE
  const handlePreviousPage = () => {
    if (currentPage > 0) {
      setCurrentQuestion(
        (currentPage - 1) * questionsPerPage
      );

      const content =
        document.querySelector(".question-content");

      if (content) {
        content.scrollTo({
          top: 0,
          behavior: "smooth",
        });
      }
    }
  };

  // SUBMIT
  const handleSubmit = () => {
    alert("Test Submitted Successfully!");
  };

  // PROGRESS
  const answeredCount = Object.keys(
    selectedAnswers
  ).length;

  const progress = Math.round(
    (answeredCount / questions.length) * 100
  );

  return (
    <div className="attempt-test-layout">
      {/* HEADER */}

      <div className="attempt-header">
        <button className="save-btn">
          <FontAwesomeIcon icon={faXmark} />

          <span>Save & Exit</span>
        </button>

        <h2>Midterm Examination</h2>

        <div className="timer-box">
          <div className="timer-icon">
            <FontAwesomeIcon icon={faClock} />
          </div>

          <div className="timer-content">
            <span className="timer-label">
              TIME REMAINING
            </span>

            <span className="timer-time">
              {formatTime(timeLeft)}
            </span>
          </div>
        </div>
      </div>

      {/* BODY */}

      <div className="attempt-body">
        {/* SIDEBAR */}

        <div className="question-sidebar">
          <div className="sidebar-header">
            <h3>Question Navigator</h3>

            <div className="progress-row">
              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{
                    width: `${progress}%`,
                  }}
                />
              </div>

              <span>{progress}% Complete</span>
            </div>
          </div>

          {/* PAGE 1 */}

          <div className="page-section">
            <p className="page-title">
              PAGE 1 (1-10)
            </p>

            <div className="question-grid">
              {questions
                .slice(0, 10)
                .map((question, index) => (
                  <button
                    key={question.id}
                    className={`question-number-btn ${
                      selectedAnswers[
                        question.id
                      ] !== undefined
                        ? "answered"
                        : ""
                    }`}
                    onClick={() =>
                      handleQuestionClick(index)
                    }
                  >
                    <span>{question.id}</span>
                  </button>
                ))}
            </div>
          </div>

          {/* PAGE 2 */}

          <div className="page-section">
            <p className="page-title">
              PAGE 2 (11-20)
            </p>

            <div className="question-grid">
              {questions
                .slice(10, 20)
                .map((question, index) => (
                  <button
                    key={question.id}
                    className={`question-number-btn ${
                      selectedAnswers[
                        question.id
                      ] !== undefined
                        ? "answered"
                        : ""
                    }`}
                    onClick={() =>
                      handleQuestionClick(
                        index + 10
                      )
                    }
                  >

                    <span>{question.id}</span>
                  </button>
                ))}
            </div>
          </div>
        </div>

        {/* MAIN CONTENT */}

        <div className="question-content">
          <div className="question-top">
            <p>
              QUESTIONS{" "}
              {currentPage * 10 + 1}-
              {currentPage * 10 + 10} OF{" "}
              {questions.length}
            </p>

            <span>Page {currentPage + 1}</span>
          </div>

          {pageQuestions.map((question, index) => {
            const actualIndex =
              currentPage * questionsPerPage +
              index;

            return (
              <div
                key={question.id}
                id={`question-${actualIndex}`}
                className="question-card"
              >
                <span className="question-label">
                  Question {question.id}
                </span>

                <h3>{question.question}</h3>

                <div className="options-wrapper">
                  {question.options.map(
                    (option, optionIndex) => (
                      <div
                        key={optionIndex}
                        className={`option-item ${
                          selectedAnswers[
                            question.id
                          ] === optionIndex
                            ? "selected"
                            : ""
                        }`}
                        onClick={() =>
                          handleSelectOption(
                            question.id,
                            optionIndex
                          )
                        }
                      >
                        <div className="custom-radio">
                          {selectedAnswers[
                            question.id
                          ] === optionIndex && (
                            <FontAwesomeIcon
                              icon={faCircle}
                            />
                          )}
                        </div>

                        <input
                          type="radio"
                          checked={
                            selectedAnswers[
                              question.id
                            ] === optionIndex
                          }
                          readOnly
                        />

                        <span>{option}</span>
                      </div>
                    )
                  )}
                  
                </div>
              </div>
            );
          })}

          {/* FOOTER */}

          <div className="pagination-footer">
            <div className="pagination-left">
              <button
                className="page-btn secondary"
                onClick={handlePreviousPage}
                disabled={currentPage === 0}
              >
                <FontAwesomeIcon
                  icon={faArrowLeft}
                />

                <span>Previous Page</span>
              </button>

              <button
                className="page-btn primary"
                onClick={handleNextPage}
                disabled={currentPage === 1}
              >
                <span>Next Page</span>

                <FontAwesomeIcon
                  icon={faArrowRight}
                />
              </button>
            </div>

            <button
              className="submit-btn"
              onClick={handleSubmit}
            >
              Submit Test
            </button>
          </div>
          </div>
      </div>
    </div>
  );
};

export default AttemptTest;