import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  function handleInput(evt){
    setEmail(evt.target.value)
  }

  function handlePass(evt){
    setPassword(evt.target.value)
  }

  const handleLogin = async (evt) => {
    evt.preventDefault();

    if (!email || !password) {
      setError("Please enter both email and password");
      return;
    }

    try {
      const res = await axios.post("https://login-clone.onrender.com/login", {
        email,
        password,
      });

      if (res.data.success) {
        navigate("/dashboard");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="h-screen bg-black flex items-center justify-center">
      <div className="bg-black bg-opacity-80 p-10 rounded w-96">
        <h1 className="text-white text-3xl font-bold mb-6">Sign In</h1>

        {error && <p className="text-red-500 mb-3">{error}</p>}

        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <input
            type="email"
            placeholder="Email"
            className="p-3 rounded bg-gray-700 text-white"
            value={email}
            onChange={handleInput}
          />

          <input
            type="password"
            placeholder="Password"
            className="p-3 rounded bg-gray-700 text-white"
            value={password}
            onChange={handlePass}
          />

          <button className="bg-red-600 hover:bg-red-700 p-3 rounded text-white font-semibold">
            Sign In
          </button>

          <p className="text-gray-400 mt-4 text-sm">New to Netflix ? <Link to={"/"} className="underline text-white cursor-pointer">Sign up now</Link> </p>
        </form>
      </div>
    </div>
  );
}


export default Login;
