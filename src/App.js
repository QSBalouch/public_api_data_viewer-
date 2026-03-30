import React from "react";
import UserList from "./UserList";
import "./App.css";

function App() {
  return (
    <div className="container">
      <h1>Public API Data Viewer</h1>
      <UserList />
    </div>
  );
}

export default App;