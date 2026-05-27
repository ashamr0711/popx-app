import { useState } from "react";
import { useNavigate } from "react-router-dom";
import MobileContainer from "../components/MobileContainer";

function Register() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        fullName: "",
        phone: "",
        email: "",
        password: "",
        company: "",
        agency: "Yes",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        localStorage.setItem("popxUser", JSON.stringify(formData));

        navigate("/profile");
    };

    return (
        <MobileContainer>
            <div className="register-page">
                <h1>
                    Create your
                    <br />
                    PopX account
                </h1>

                <form onSubmit={handleSubmit} className="register-form">
                    {/* Full Name */}
                    <div className="input-group">
                        <label>
                            Full Name<span>*</span>
                        </label>

                        <input
                            type="text"
                            name="fullName"
                            placeholder="Marry Doe"
                            value={formData.fullName}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    {/* Phone */}
                    <div className="input-group">
                        <label>
                            Phone number<span>*</span>
                        </label>

                        <input
                            type="text"
                            name="phone"
                            placeholder="Marry Doe"
                            value={formData.phone}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    {/* Email */}
                    <div className="input-group">
                        <label>
                            Email address<span>*</span>
                        </label>

                        <input
                            type="email"
                            name="email"
                            placeholder="Marry Doe"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    {/* Password */}
                    <div className="input-group">
                        <label>
                            Password<span>*</span>
                        </label>

                        <input
                            type="password"
                            name="password"
                            placeholder="Marry Doe"
                            value={formData.password}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    {/* Company */}
                    <div className="input-group">
                        <label>Company name</label>

                        <input
                            type="text"
                            name="company"
                            placeholder="Marry Doe"
                            value={formData.company}
                            onChange={handleChange}
                        />
                    </div>

                    {/* Agency */}
                    <div className="agency-section">
                        <p>
                            Are you an Agency?<span>*</span>
                        </p>

                        <div className="radio-group">
                            <label className="radio-label">
                                <input
                                    type="radio"
                                    name="agency"
                                    value="Yes"
                                    checked={formData.agency === "Yes"}
                                    onChange={handleChange}
                                />
                                Yes
                            </label>

                            <label className="radio-label">
                                <input
                                    type="radio"
                                    name="agency"
                                    value="No"
                                    checked={formData.agency === "No"}
                                    onChange={handleChange}
                                />
                                No
                            </label>
                        </div>
                    </div>

                    {/* Button */}
                    <button type="submit" className="primary-btn register-btn">
                        Create Account
                    </button>
                </form>
            </div>
        </MobileContainer>
    );
}

export default Register;