import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  function handleUInput(evt){
        setEmail(evt.target.value);
    }

    function handlePInput(evt){
        setPassword(evt.target.value);
    }

  const handleSignup = async (evt) => {
    evt.preventDefault();

    if (!email || !password) {
      setMsg("Please fill all fields");
      return;
    }

    try {
      const res = await axios.post("https://login-clone.onrender.com/signup", {
        email,
        password,
      });

      setMsg(res.data.message);
      setTimeout(() => navigate("/login"), 1500);
    } catch (err) {
      setMsg(err.response?.data?.message || "Signup failed");
    }
  };

  return (
    <div className="h-screen bg-black flex items-center justify-center">
      <div className="bg-black bg-opacity-80 p-10 rounded w-96">
        <h1 className="text-white text-3xl font-bold mb-6">Sign Up</h1>

        {msg && <p className="text-green-500  mb-3">{msg}</p>}

        <form onSubmit={handleSignup} className="flex flex-col gap-4">
          <input
            type="email"
            placeholder="Email"
            className="p-3 rounded bg-gray-700 text-white"
            value={email}
            onChange={handleUInput}
          />

          <input
            type="password"
            placeholder="Password"
            className="p-3 rounded bg-gray-700 text-white"
            value={password}
            onChange={handlePInput}
          />

          <button className="bg-red-600 hover:bg-red-700 p-3 rounded text-white font-semibold">
            Sign Up
          </button>
        </form>

        <p className="text-gray-400 mt-4 text-sm">Already have an account? <Link to={"/login"} className="underline text-white cursor-pointer">Sign in</Link> </p>
        
      </div>
    </div>
  );
}

export default Signup;
