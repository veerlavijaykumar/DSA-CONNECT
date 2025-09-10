import { SignIn } from "@clerk/clerk-react";
import 'bootstrap/dist/css/bootstrap.min.css';
import coverImg from "../assets/cover_image.jpg";

export default function SignInPage() {
  return (
    <div
      className="d-flex align-items-center justify-content-center vh-100 p-2"
      style={{
        backgroundImage: `url(${coverImg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="card shadow-lg p-4" style={{ maxWidth: "470px", width: "100%" }}>
        <h2 className="text-center text-info fw-bold mb-4">
          Sign in to <span className="text-primary">DSA-CONNECT</span>
        </h2>

        <SignIn
          routing="path"      // must be path for React Router
          path="/sign-in"      // base path
          appearance={{
            elements: {
              formButtonPrimary: "btn fw-semibold text-primary text-center shadow-sm",
              card: "bg-white border border-1 rounded-3",
              headerTitle: "d-none",
              socialButtonsBlockButton: "btn btn-outline-secondary w-100 mb-2",
              formFieldInput: "form-control mb-3",
            },
          }}
        />
      </div>
    </div>
  );
}
