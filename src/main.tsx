import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./index.css";
import App from "./App";
import WriteupPage from "./WriteupPage";
import wuwaContent from "./writeups/wuwa.md?raw";
import byovdContent from "./writeups/byovd-shield.md?raw";

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route
          path="/writeups/anticheat"
          element={
            <WriteupPage
              content={wuwaContent}
              title="Defeating Anticheat Expert"
              date="June 2024"
            />
          }
        />
        <Route
          path="/writeups/byovd-shield"
          element={
            <WriteupPage
              content={byovdContent}
              title="Finding a Novel BYOVD Driver in Disk Restoration Software"
              date="May 2026"
            />
          }
        />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
