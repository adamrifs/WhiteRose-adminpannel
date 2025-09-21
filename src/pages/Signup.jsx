import React, { useState } from "react";
import axios from "axios";
import "../css/Auth.css";
import Cookies from 'js-cookie'

const Signup = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isSignup, setIsSignup] = useState(true);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (isSignup) {
                const response = await axios.post('http://localhost:7000/api/auth/adminRegister', { name, email, password })
                setName('')
                setEmail('')
                setPassword('')
                alert('signup succesfull')
            } else {
                const response = await axios.post('http://localhost:7000/api/auth/adminLogin', { email, password }, {
                    withCredentials: true
                })
                if (response.data.token) {
                    Cookies.set('jwt', response.data.token, { expires: 5 })
                }
                window.location.href = '/dashboard'
            }
        } catch (error) {
            alert(error.response?.data?.message || "Signup failed");
        }
    };

    return (
        <div className="auth-wrapper">
            {/* Left Side (Form) */}
            <div className="auth-left">
                <div className="auth-box">
                    <div className="logo">
                        {/* <img src="/logo192.png" alt="logo" /> */}
                    </div>
                    <h2>{isSignup ? "Create Account" : "Welcome Back"}</h2>
                    <p>{isSignup ? "Register as Admin" : "Login to Admin Dashboard"}</p>

                    <form onSubmit={handleSubmit}>
                        {isSignup && (
                            <input
                                type="text"
                                placeholder="Full Name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                            />
                        )}
                        <input
                            type="email"
                            placeholder="Email address"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                        <input
                            type="password"
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />

                        <button type="submit">{isSignup ? "Sign Up" : "Login"}</button>
                    </form>

                    <p className="switch-text">
                        {isSignup ? "Already have an account?" : "Don’t have an account?"}{" "}
                        <span onClick={() => setIsSignup(!isSignup)}>
                            {isSignup ? "Login" : "Sign Up"}
                        </span>
                    </p>
                </div>
            </div>

            {/* Right Side (Banner) */}
            <div className="auth-right">
                <div className="banner-text">
                    <h1>Enter the Future</h1>
                    <h2>of Admin Management, today</h2>
                </div>
            </div>
        </div>
    );
};

export default Signup;
