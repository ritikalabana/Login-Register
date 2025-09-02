import { useState } from "react";
import SocialLogin from "./components/SocialLogin";
import InputField from "./components/InputField";

const App = () => {
  const [isSignup, setIsSignup] = useState(false);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [messageColor, setMessageColor] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // Console logs for debugging
    console.log("Full Name:", fullName);
    console.log("Email:", email);
    console.log("Password:", password);
    console.log("Confirm Password:", confirmPassword);

    // Validation
    if (isSignup) {
      if (!fullName || !email || !password || !confirmPassword) {
        setMessage("Please fill all fields!");
        setMessageColor("red");
        return;
      }

      if (password !== confirmPassword) {
        setMessage("Passwords do not match!");
        setMessageColor("red");
        return;
      }

      setMessage("Signup successful!");
      setMessageColor("green");
    } else {
      if (!email || !password) {
        setMessage("Please enter email and password!");
        setMessageColor("red");
        return;
      }

      setMessage("Login successful!");
      setMessageColor("green");
    }
  };

  return (
    <div className="login-container">
      <h2 className="form-title">
        {isSignup ? "Sign up with" : "Log in with"}
      </h2>

      {/* Social login buttons */}
      <SocialLogin />

      <p className="separator"><span>or</span></p>

      {/* Form */}
      <form className="login-form" onSubmit={handleSubmit}>
        {isSignup ? (
          <>
            <InputField
              type="text"
              placeholder="Full Name"
              icon="Person"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
            />
            <InputField
              type="email"
              placeholder="Email address"
              icon="mail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <InputField
              type="password"
              placeholder="Password"
              icon="lock"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <InputField
              type="password"
              placeholder="Confirm Password"
              icon="lock"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
          </>
        ) : (
          <>
            <InputField
              type="email"
              placeholder="Email address"
              icon="mail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <InputField
              type="password"
              placeholder="Password"
              icon="lock"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <a href="#" className="forgot-password-link">Forgot password?</a>
          </>
        )}

        {/* Message */}
        {message && (
          <p style={{ color: messageColor, marginTop: "8px" }}>{message}</p>
        )}

        {/* Submit button */}
        <button type="submit" className="login-button">
          {isSignup ? "Sign Up" : "Log In"}
        </button>
      </form>

      {/* Toggle text */}
      <p className="signup-prompt">
        {isSignup ? (
          <>
            Already have an account?{" "}
            <span
              className="signup-link"
              style={{ color: "blue", cursor: "pointer" }}
              onClick={() => setIsSignup(false)}
            >
              Log in
            </span>
          </>
        ) : (
          <>
            Don&apos;t have an account?{" "}
            <span
              className="signup-link"
              style={{ color: "blue", cursor: "pointer" }}
              onClick={() => setIsSignup(true)}
            >
              Sign up
            </span>
          </>
        )}
      </p>
    </div>
  );
};

export default App;
