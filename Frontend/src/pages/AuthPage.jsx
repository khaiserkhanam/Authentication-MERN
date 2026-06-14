import React from "react";
import SocialButtons from "../components/SocialButtons";
import LoginForm from "../components/LoginForm";
import RegisterForm from "../components/RegisterForm";

function AuthPage() {
  return (
    <div className="container">
      <div className="card">
        <h1>AuthLab</h1>
        {/* Social Buttons */}
        <SocialButtons />
        <hr />
        {/* Login Form */}
        <LoginForm />
        <hr />
        {/* Registration Form */}
        <RegisterForm />
      </div>
    </div>
  );
}

export default AuthPage;
