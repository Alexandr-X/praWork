import "./freelancers-profile-page.component.css";

export const FreelancersProfilePage = () => {
  return (
    <div className="frelancersProfileCont">
      <div className="freelancerInfoCont">
        <img src="" alt="freelancers logo" />
        <div className="mainInfoOfFreelancer">
          {" "}
          <p className="frelancersUsername">username</p>
          <p className="freelancersWOrkField">webdev</p>
          <p className="rating">rating</p>
          <p className="location">Mensk</p>
          <p className="costPHour">1000 $/h</p>
        </div>
        <button>messedge</button>
      </div>
      <div className="editBtnCont">
        <button className="freelancersProfileEdit">edit your profile</button>
      </div>
      <div className="frelancersDesribtion">
        <h2>I'm webdeveloper and...</h2>
      </div>
      <div className="portfolioProjectsCOnt">portfolio</div>
    </div>
  );
};
