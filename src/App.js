import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import MyClasses from "./pages/MyClasses";
import MyAssignments from "./pages/MyAssignments";
import MyAssessments from "./pages/MyAssessments";
import Notifications from "./pages/Notifications";
import CreateClass from "./components/CreateClass";
import JoinClass from "./components/JoinClass";
import MyClass from "./SubClass/MyClass";
import General from "./SubClass/General";
import Files from "./SubClass/Files";
import Test from "./SubClass/Test";
import AddTest from "./SubClass/AddTest";
import Assignment from "./SubClass/Assignment";
import AssignmentDetails from "./SubClass/AssignmentDetails";
import "./styles/Theme.css";
import "./styles/App.css";

function App() {
  const [darkMode, setDarkMode] = useState(true);

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showJoinModal, setShowJoinModal] = useState(false);

  return (
    <BrowserRouter>

      <div className={darkMode ? "app dark" : "app light"}>

        {/* SIDEBAR */}
        <Sidebar
          openCreateModal={() => setShowCreateModal(true)}
          openJoinModal={() => setShowJoinModal(true)}
        />

        {/* MAIN CONTENT */}
        <main className="main-content">

          <Header
            darkMode={darkMode}
            setDarkMode={setDarkMode}
          />

          <Routes>

            {/* HOME */}
            <Route path="/" element={<MyClasses />} />

            {/* OTHER PAGES */}
            <Route path="/myassignments" element={<MyAssignments />} />
            <Route path="/myassessments" element={<MyAssessments />} />
            <Route path="/notifications" element={<Notifications />} />

            {/* NESTED CLASS ROUTES */}
            <Route path="/myclass/*" element={<MyClass />}>
          <Route index element={<General />} />
          <Route path="files" element={<Files />} />
          <Route path="assignment" element={<Assignment />} />
          <Route path="assignment-details" element={<AssignmentDetails />}/>
          <Route path="tests" element={<Test />} />
          <Route path="add-test" element={<AddTest />} />
          </Route>

          </Routes>

        </main>

        {/* MODALS */}
        {showCreateModal && (
          <CreateClass closeModal={() => setShowCreateModal(false)} />
        )}

        {showJoinModal && (
          <JoinClass closeModal={() => setShowJoinModal(false)} />
        )}

      </div>

    </BrowserRouter>
  );
}

export default App;