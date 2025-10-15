import { useState } from "react";
import "./freelancersPageHeader.style.css";
import { useNavigate } from "react-router";

export const FreelancersPageHeader = () => {
  const navigator = useNavigate();
  const [profileLogo, setProfileLogo] = useState<string>(
    "https://cdn-icons-png.freepik.com/512/9650/9650503.png?ga=GA1.1.539172598.1740419676"
  );

  const handleOnProfileBnClick = () => {
    navigator("/freelacnerProfilePage");
  };
  return (
    <div className="headerCont">
      <div className="sideOfHeader">
        {" "}
        <div className="websiteNameCont">
          <img
            className="websiteLogo"
            src="https://api.deepai.org/job-view-file/2465847d-5e41-408a-97d0-7569b66fb43d/outputs/output.jpg"
            alt="websiteLogo"
          />
          <p className="websiteName">pracaWork</p>
        </div>
        <p className="goToMessegeBtn">messeges</p>
      </div>

      <div className="sideOfHeader" onClick={handleOnProfileBnClick}>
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
