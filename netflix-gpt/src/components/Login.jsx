import React, { useState } from "react";
import { LOGO, LOGO_BG } from "../resources/constant";
import Header from "./Header";

const Login = () => {
  const [isSignIn, setIsSignIn] = useState(true);
  const handleSignUp = () => {
    setIsSignIn(!isSignIn);
  };

  return (
    <div>
      <Header />
      <div className="absolute">
        <img src={LOGO_BG} alt="logo" />
      </div>

      <form className="absolute bg-black/80 w-3/12 p-10 mx-auto right-0 left-0 my-50 text-white rounded-lg">
        <h1 className="font-bold text-3xl py-4">
          {isSignIn ? "Sign In" : "Sign  Up"}
        </h1>

       {!isSignIn && <input type="text" 
        placeholder="Full Name"
          className="py-2 my-2 w-full bg-gray-500 px-5 rounded-lg"/>}
        <input
          type="text"
          placeholder="Email"
          className="py-2 my-2 w-full bg-gray-500 px-5 rounded-lg"
        />
        <input
          type="password"
          placeholder="Password"
          className="py-2 my-2 w-full bg-gray-500 px-5 rounded-lg"
        />
        
        <button className="py-4 w-full mt-2 bg-amber-900 rounded-lg">
          {isSignIn ? "Sign In" : "Sign  Up"}
        </button>
        <p className="mt-4" onClick={handleSignUp}> {isSignIn ? "New to netflix ? " : "Already registered ? "}
           {isSignIn ? "Sign Up" : "Sign  In"}
        </p>
      </form>
    </div>
  );
};

export default Login;
