import React, { useState } from "react";
import {useNavigate,  Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";


const Login = () => {
  const {login} = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const navigate = useNavigate();

  async function onSubmit(e){
    e.preventDefault();

    setErr("");

    try{
      await login({email, password});
      navigate("/");

    }catch(e){
      setErr(e.message);
    }

  }


  return (
    <div className="max-w-md mx-auto p-4 rounded-2xl bg-[#14161A] mt-10">
      <h1 className="text-2xl font-bold mb-4">Login</h1>

      {err && <p className="text-red-400">{err}</p>}

      <form onSubmit={onSubmit} className="flex flex-col gap-3">
        <input
          className="rounded-lg p-2 bg-[#0f1115]"
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          className="rounded-lg p-2 bg-[#0f1115]"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button
          className="px-4 py-2 rounded-2xl bg-[#0f2937] hover:bg-[#2b3648]"
          type="submit"
        >
          Login
        </button>
      </form>

      <p className="mt-3 text-sm opacity-80">
        No Account?{" "}
        <Link to="/signup" className="underline">
          Signup
        </Link>
      </p>
    </div>
  );
};

export default Login;
