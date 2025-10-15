import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { store } from "./store/store.ts";
import { Provider } from "react-redux";
import { BrowserRouter, Route, Routes } from "react-router";
import {
  MainEmployerPage,
  MainFrelancerPage,
  FreelancersProfilePage,
} from "./pages/index.ts";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Provider store={store}>
      <BrowserRouter basename="/">
        <Routes>
          <Route path="/" element={<App />} />
          <Route path="/mainFrealancer" element={<MainFrelancerPage />} />
          <Route path="/mainEmployer" element={<MainEmployerPage />} />
          <Route
            path="/freelacnerProfilePage"
            element={<FreelancersProfilePage />}
          />
        </Routes>
      </BrowserRouter>{" "}
    </Provider>
  </StrictMode>
);
