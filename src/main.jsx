import React from "react";
import ReactDOM from "react-dom/client";
import { StoreProvider } from "./store";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Page1 from "./Page1";
import Page2 from "./Page2";


ReactDOM.createRoot(document.getElementById("root")).render(
  <StoreProvider>
    <BrowserRouter>
      <nav>
        <Link to="/">Página 1</Link> | <Link to="/page2">Página 2</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Page1 />} />
        <Route path="/page2" element={<Page2 />} />
      </Routes>
    </BrowserRouter>
  </StoreProvider>
);
