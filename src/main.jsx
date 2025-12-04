import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import router from "./Router/Routes.jsx";
import "./index.css";

// ✅ AOS import & init
import AOS from "aos";
import "aos/dist/aos.css";

AOS.init({
  duration: 1200, // animation duration
  easing: "ease-in-out", // animation easing
  once: true, // scroll এ একবারই animation হবে
  offset: 100, // viewport এ আসার আগে 100px
});

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
