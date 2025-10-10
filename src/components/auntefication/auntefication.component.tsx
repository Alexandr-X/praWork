import "./auntefication.style.css";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import React, { useState } from "react";
import { useNavigate } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import {
  changeEmail,
  changeUserName,
} from "../../store/reducers/userInfoSlice";
import type { RootState } from "../../store";

export const Auntefication = () => {
  const [email, setEmail] = useState<string>("");
  const [userName, setUserName] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [isUserAlrdHaveAcc, setIsUserAlrdHaveAcc] = useState<boolean>(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const userType = useSelector(
    (state: RootState) => state.userInfo.profileType
  );

  useGSAP(() =>
    gsap.fromTo(
      ".authCont",
      { opacity: 0, x: -340 },
      { opacity: 1, x: 0, duration: 2 }
    )
  );

  const handleOnInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.currentTarget.placeholder === "userName") {
      setUserName(e.currentTarget.value);
    } else if (e.currentTarget.placeholder === "email") {
      setEmail(e.currentTarget.value);
    } else if (e.currentTarget.placeholder === "password") {
      setPassword(e.currentTarget.value);
    }
  };

  const handleOnHaveAccBtn = () => {
    setIsUserAlrdHaveAcc(!isUserAlrdHaveAcc);
  };
  const handleOnEntere = () => {
    dispatch(changeEmail(email));
    dispatch(changeUserName(userName));
    if (userType === "programmer") navigate("/mainFrealancer");
    else navigate("/mainEmployer");
  };

  return (
    <div className="authCont">
      {!isUserAlrdHaveAcc ? (
        <input
          value={userName}
          className="authContInp"
          type="text"
          placeholder="userName"
          onChange={handleOnInputChange}
        />
      ) : null}

      <input
        value={email}
        className="authContInp"
        type="text"
        placeholder="email"
        onChange={handleOnInputChange}
      />

      <input
        value={password}
        className="authContInp"
        type="password"
        placeholder="password"
        onChange={handleOnInputChange}
      />
      <div className="btnCont">
        <div className="enteredBtn" onClick={handleOnHaveAccBtn}>
          {!isUserAlrdHaveAcc ? "have acc" : "create acc"}
        </div>
        <div className="enteredBtn" onClick={handleOnEntere}>
          {!isUserAlrdHaveAcc ? "  sign in" : "  sign up"}
        </div>
      </div>
    </div>
  );
};
