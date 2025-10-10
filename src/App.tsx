import { useDispatch } from "react-redux";
import "./App.css";
import { changeProfileType } from "./store/reducers/userInfoSlice";
import { useState } from "react";
import { Auntefication } from "./components";

function App() {
  const [isProfileTypeChose, setIsProfileTypeChose] = useState<boolean>(false);
  const dispatch = useDispatch();

  const handleOnProfileTypeBtn = (e: React.MouseEvent<HTMLDivElement>) => {
    dispatch(changeProfileType(e.currentTarget.innerText));
    setIsProfileTypeChose(true);
  };
  const handleOnToFirstBtnMoveBtn = () => {
    setIsProfileTypeChose(false);
  };
  return (
    <>
      {!isProfileTypeChose ? (
        <div className="userTypeCont">
          <div className="userTypeContUnit1" onClick={handleOnProfileTypeBtn}>
            programmer
          </div>
          <div className="userTypeContUnit2" onClick={handleOnProfileTypeBtn}>
            employyer
          </div>
        </div>
      ) : (
        <div>
          <button
            className="backToFirtScreen"
            onClick={handleOnToFirstBtnMoveBtn}
          >
            X
          </button>
          <Auntefication />
        </div>
      )}
    </>
  );
}

export default App;
