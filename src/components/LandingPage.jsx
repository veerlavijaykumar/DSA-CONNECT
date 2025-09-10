import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@clerk/clerk-react"; // Get auth state
import BannerImg from "../assets/DSA-CONNECT-banner.jpg";

export default function LandingPage() {
  const navigate = useNavigate();
  const { isSignedIn } = useAuth(); // Clerk auth status

  // Redirect signed-in users directly to dashboard

  useEffect(() => {
    if (isSignedIn) {
      navigate("/dashboard");
    }
  }, [isSignedIn, navigate]);

  return (
    <div className="landing-container">
      {/* Fullscreen Banner */}
      <img src={BannerImg} alt="DSA-CONNECT Banner" className="banner-img" />

      {/* Centered Overlay */}
      <div className="overlay">
        <button className="signin-btn" onClick={() => navigate("/sign-in")}>
          Sign In to Continue
        </button>
      </div>

      {/* Inline CSS */}
      <style>{`
        .landing-container {
          position: relative;
          width: 100%;
          height: 100vh;
          overflow: hidden;
        }

        .banner-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          position: absolute;
          top: 0;
          left: 0;
        }

        .overlay {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, 280%);
          text-align: center;
          z-index: 10;
        }

        .signin-btn {
          background: linear-gradient(90deg, #FFD700, #6A0DAD);
          color: white;
          padding: 0.75rem 1.5rem;
          border: none;
          border-radius: 0.5rem;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.3s ease;
        }
        .signin-btn:hover {
          background: linear-gradient(90deg, #6A0DAD, #FFD700);
        }

        /* Responsive button sizing */
        @media (min-width: 640px) {
          .signin-btn {
            font-size: 1rem;
            padding: 1rem 2rem;
          }
        }

        @media (min-width: 1024px) {
          .signin-btn {
            font-size: 1.125rem;
            padding: 1.25rem 2.5rem;
          }
        }
      `}</style>
    </div>
  );
}
