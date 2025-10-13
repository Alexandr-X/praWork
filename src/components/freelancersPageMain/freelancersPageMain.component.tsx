import "./freelancersPageMain.style.css";
import { VacancyComponent } from "../vacancyComponent";

export const FreelancersPageMain = () => {
  return (
    <div className="mainCont">
      <div className="findCont">
        <h2>Text.Main</h2>
        <div className="mainSerchCont">
          <div className="searchVacancyCont">
            <input type="text" />
            <button>find</button>
          </div>
          <div className="filtersCont">
            <div className="filterUnit">filter 1</div>
            <div className="filterUnit">filter 2</div>
            <div className="filterUnit">filter 3</div>
          </div>
        </div>
      </div>
      <div className="vacancy">
        <h2>Text.Vacancy</h2>
        <div>
          <p>cikl{<VacancyComponent />}</p>
        </div>
      </div>
    </div>
  );
};
