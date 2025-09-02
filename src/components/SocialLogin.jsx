import googleIcon from "../assets/google.svg";
import appleIcon from "../assets/apple.svg";

const SocialLogin = () => {
  const handleGoogleSignup = () => {
    alert("Google signup clicked!");
  };

  const handleAppleSignup = () => {
    alert("Apple signup clicked!");
  };

  return (
    <div className="social-login">
      <button className="social-button" onClick={handleGoogleSignup}>
        <img src={googleIcon} alt="Google" className="social-icon" />
        Google
      </button>

      <button className="social-button" onClick={handleAppleSignup}>
        <img src={appleIcon} alt="Apple" className="social-icon" />
        Apple
      </button>
    </div>
  );
};

export default SocialLogin;
