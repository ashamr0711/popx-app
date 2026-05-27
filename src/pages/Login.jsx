import { useState } from "react";
import { useNavigate } from "react-router-dom";
import MobileContainer from "../components/MobileContainer";

function Login() {
    const navigate = useNavigate();

    const [loginData, setLoginData] = useState({
        email: "",
        password: "",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        setLoginData({
            ...loginData,
            [name]: value,
        });
    };

    const handleLogin = (e) => {
        e.preventDefault();

        const storedUser = JSON.parse(localStorage.getItem("popxUser"));

        if (
            storedUser &&
            storedUser.email === loginData.email &&
            storedUser.password === loginData.password
        ) {
            navigate("/profile");
        } else {
            alert("Invalid Email or Password");
        }
    };

    // Check if both fields are filled
    const isFormValid =
        loginData.email.trim() !== "" &&
        loginData.password.trim() !== "";

    return (
        <MobileContainer>
            <div className="login-page">
                <h1>
                    Signin to your
                    <br />
                    PopX account
                </h1>

                <p>
                    Lorem ipsum dolor sit amet,
                    <br />
                    consectetur adipiscing elit,
                </p>

                <form onSubmit={handleLogin} className="login-form">
                    {/* Email */}
                    <div className="input-group">
                        <label>Email Address</label>

                        <input
                            type="email"
                            name="email"
                            placeholder="Enter email address"
                            value={loginData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    {/* Password */}
                    <div className="input-group">
                        <label>Password</label>

                        <input
                            type="password"
                            name="password"
                            placeholder="Enter password"
                            value={loginData.password}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    {/* Login Button */}
                    <button
                        type="submit"
                        className={
                            loginData.email.trim() !== "" &&
                            loginData.password.trim() !== ""
                                ? "login-btn active-login-btn"
                                : "login-btn"
                        }
                    >
                        Login
                    </button>
                </form>
            </div>
        </MobileContainer>
    );
}

export default Login;