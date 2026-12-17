
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserRound } from "lucide-react";
import "./Account.css";
import API_URL from "../../api";

function Account() {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const endpoint = isLogin ? "login" : "register";

      const response = await fetch(
        `${API_URL}/api/auth/${endpoint}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(
            isLogin
              ? { email, password }
              : { name, email, password }
          ),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Something went wrong");
      }

      if (isLogin) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));

        setMessage("Login successful! Welcome back.");
        setMessageType("success");

        setTimeout(() => navigate("/"), 1000);
      } else {
        setMessage("Account created successfully! Please sign in.");
        setMessageType("success");

        setIsLogin(true);
        setName("");
        setPassword("");
      }
    } catch (error) {
      setMessage(error.message || "Unable to connect to server");
      setMessageType("error");
    } finally {
      setLoading(false);
    }
  };

  const switchMode = () => {
    setIsLogin(!isLogin);
    setMessage("");
    setName("");
    setEmail("");
    setPassword("");
  };

  return (
    <main className="account-page">
      <div className="account-card">
        <div className="account-heading">
          <UserRound size={32} />

          <h1>{isLogin ? "Welcome Back" : "Create Account"}</h1>

          <p>
            {isLogin
              ? "Sign in to your VOLTARA account."
              : "Join VOLTARA and discover premium technology."}
          </p>
        </div>

        <form className="account-form" onSubmit={handleSubmit}>
          {!isLogin && (
            <label>
              Full Name
              <input
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </label>
          )}

          <label>
            Email Address
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </label>

          <label>
            Password
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
            />
          </label>

          {message && (
            <p className={`account-message ${messageType}`}>
              {message}
            </p>
          )}

          <button
            type="submit"
            className="account-submit"
            disabled={loading}
          >
            {loading
              ? "Please wait..."
              : isLogin
              ? "Sign In"
              : "Create Account"}
          </button>
        </form>

        <p className="account-switch">
          {isLogin
            ? "Don't have an account?"
            : "Already have an account?"}

          <button type="button" onClick={switchMode}>
            {isLogin ? "Sign Up" : "Sign In"}
          </button>
        </p>

        <Link to="/" className="account-home">
          Back to Home
        </Link>
      </div>
    </main>
  );
}

export default Account;
