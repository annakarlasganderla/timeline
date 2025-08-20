import React from "react";
import ReactDOM from "react-dom/client";
import Timeline from "./components/TimeLine/index.js";

function App() {
  return (
    <div>
      <Timeline/>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);