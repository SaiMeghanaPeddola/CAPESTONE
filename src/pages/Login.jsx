import "../styles/styles.css";

import { useNavigate } from "react-router-dom";
import { auth } from "../firebase";
import {
  GoogleAuthProvider,
  signInWithPopup
} from "firebase/auth";

function Login() {
  const navigate = useNavigate();

  const handleGoogleLogin = async () => {
    try {
      const provider = new GoogleAuthProvider();

      // 🔴 THIS LINE IS VERY IMPORTANT
      provider.setCustomParameters({
        prompt: "select_account",
      });

      const result = await signInWithPopup(auth, provider);
      console.log("Logged in user:", result.user);

      // redirect after success
      navigate("/dashboard");
    } catch (error) {
      console.error(error);
      alert(error.message);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-logo">✨</div>

        <h2>Welcome to FutureLearnX</h2>
        <p className="auth-subtext">Sign in to continue</p>

        <button className="google-btn" onClick={handleGoogleLogin}>
          Continue with Google
        </button>

        <div className="divider">OR</div>

        <input type="email" placeholder="Email" />
        <input type="password" placeholder="Password" />

        <button className="primary-btn">Sign In</button>

        <div className="auth-footer">
          <span>Forgot password?</span>
          <span>
            Need an account? <b>Sign up</b>
          </span>
        </div>
      </div>
    </div>
  );
}

export default Login;
