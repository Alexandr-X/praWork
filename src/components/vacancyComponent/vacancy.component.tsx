import "./vacancy.component.style.css";

export const VacancyComponent = () => {
  return (
    <div className="vacancyUnit">
      <h2>name of work</h2>
      <div>
        <span>when dropped</span>
      </div>

      <div>
        {" "}
        <p>description</p>
      </div>

      <div>
        <span>cost$</span>
      </div>

      <div>
        {" "}
        <p>Who drop</p>
      </div>

      <div>
        {" "}
        <button>write</button>
      </div>
    </div>
  );
};
