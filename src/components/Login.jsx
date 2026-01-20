import React from "react";
import Header from "./Header";

const Login = () => {
  return (
    <div className="relative h-screen w-screen ">
      <Header />{" "}
      
      <img
        className="absolute inset-0 -z-10 h-full w-full object-cover"
        src="https://assets.nflxext.com/ffe/siteui/vlv3/797df41b-1129-4496-beb3-6fc2f29c59d3/web/IN-en-20260112-TRIFECTA-perspective_004732f9-7464-4a7c-940b-4a51c4f0f73f_large.jpg"
        alt="banner"
      />
<div className="absolute inset-0 flex items-center justify-center text-zinc-300 bg-black/70">
<div className="bg-black/80 p-8 rounded-md w-[320px] space-y-4">

        <h1 className="text-white text-2xl font-semibold">Sign In</h1>
        <input className="w-full bg-gray-800 rounded p-2 text-white" type="email" name="" id="" placeholder="Enter your Email"/>
        <input className="w-full bg-gray-800 p-2 rounded text-white" type="password" name="" id=""placeholder="Enter your password"  />
        <button className="" type="submit"> Sign In</button>
      </div>
      </div>

    </div>
  );
};

export default Login;
