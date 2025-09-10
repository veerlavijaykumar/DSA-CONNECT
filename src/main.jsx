import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import { ClerkProvider } from "@clerk/clerk-react";
import "./index.css";

const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ClerkProvider
      publishableKey={PUBLISHABLE_KEY}
      routing="path"                 // MUST be path for React Router
      fallbackRedirectUrl="/dashboard"  // after sign-in
      afterSignOutUrl="/"               // after sign-out
    >
      <App />
    </ClerkProvider>
  </React.StrictMode>
);
