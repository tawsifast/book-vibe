import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import MainLayout from "./layout/MainLayout.jsx";
import Homepage from "./pages/homepage/Homepage.jsx";
import Books from "./pages/books/Books.jsx";
import { router } from "./routes/Routes.jsx";
import { RouterProvider } from "react-router";
import BookProvider from "./Context/BookProvider.jsx";
import { ToastContainer } from "react-toastify";



createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BookProvider>
      <RouterProvider router={router} />
      <ToastContainer />
    </BookProvider>
  </StrictMode>,
);
