import "./freelancersPageFooter.style.css";

export const FreelancersPageFooter = () => {
  return (
    <div className="footerCont">
      <div className="socialNetworkCont">
        <img
          className="footerPicture"
          src="https://cdn-icons-png.flaticon.com/512/25/25231.png"
          alt="gitHubLogo"
        />
        <p>GitHub</p>
      </div>
      <div className="socialNetworkCont">
        <img
          className="footerPicture"
          src="https://cdn-icons-png.flaticon.com/512/174/174855.png"
          alt="instagrammLogo"
        />
        <p>Instagramm</p>
      </div>
    </div>
  );
};
