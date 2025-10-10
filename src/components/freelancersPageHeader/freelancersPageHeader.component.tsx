import { useState } from "react";
import "./freelancersPageHeader.style.css";

export const FreelancersPageHeader = () => {
  const [profileLogo, setProfileLogo] = useState<string>(
    "https://cdn-icons-png.freepik.com/512/9650/9650503.png?ga=GA1.1.539172598.1740419676"
  );
  return (
    <div className="headerCont">
      <div className="sideOfHeader">
        {" "}
        <div>
          <img className="headerImages" src="" alt="websiteLogo" />
          <p className="websiteName">pracaWork</p>
        </div>
        <div className="goToMessegeBtn">messeges</div>
      </div>

      <div className="sideOfHeader">
        {" "}
        <img
          className="headerImages"
          src="https://cdn-icons-png.freepik.com/512/14624/14624864.png"
          alt="notification_picture"
        />
        <img className="headerImages" src={profileLogo} alt="profileLogo" />
      </div>
    </div>
  );
};
