import { useEffect, useState } from "react";
import MobileContainer from "../components/MobileContainer";

function Profile() {
    const [user, setUser] = useState(null);

    useEffect(() => {
        const storedUser = JSON.parse(localStorage.getItem("popxUser"));

        if (storedUser) {
            setUser(storedUser);
        }
    }, []);

    return (
        <MobileContainer>
            <div className="profile-page">
                <div className="profile-header">
                    <h2>Account Settings</h2>
                </div>

                <div className="profile-content">
                    <div className="profile-info">
                        <div className="profile-image-wrapper">
                            <img
                                src="https://i.pravatar.cc/150?img=47"
                                alt="profile"
                                className="profile-image"
                            />

                            <div className="camera-icon">📷</div>
                        </div>

                        <div>
                            <h3>{user?.fullName || "Marry Doe"}</h3>
                            <p>{user?.email || "MarryDoe@gmail.com"}</p>
                        </div>
                    </div>

                    <p className="profile-description">
                        Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr,
                        Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et
                        Dolore Magna Aliquyam Erat, Sed Diam
                    </p>
                </div>
            </div>
        </MobileContainer>
    );
}

export default Profile;