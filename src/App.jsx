import { BrowserRouter, Routes, Route } from "react-router-dom";
import { SignedIn, SignedOut } from "@clerk/clerk-react";
import LandingPage from "./components/LandingPage";
import SignInPage from "./components/SignInPage";
import Dashboard from "./components/Dashboard";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Landing page */}
        <Route path="/" element={<LandingPage />} />

        {/* SignIn page with Clerk internal routing allowed */}
        <Route path="/sign-in/*" element={
          <SignedOut>
            <SignInPage />
          </SignedOut>
        }/>


        {/* Dashboard for signed-in users */}
        <Route path="/dashboard" element={
          <SignedIn>
            <Dashboard />
          </SignedIn>
        }/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
