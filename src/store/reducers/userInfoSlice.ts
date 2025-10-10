import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface IUserInfo {
  email: string;
  profileType: string;
  userName: string;
}
const initialState: IUserInfo = {
  email: "",
  profileType: "",
  userName: "",
};
export const userInfoSlice = createSlice({
  name: "userInfo",
  initialState,
  reducers: {
    changeEmail: (state, action: PayloadAction<string>) => {
      state.email = action.payload;
    },
    changeProfileType: (state, action: PayloadAction<string>) => {
      state.profileType = action.payload;
    },
    changeUserName: (state, action: PayloadAction<string>) => {
      state.userName = action.payload;
    },
  },
});

export const { changeEmail, changeProfileType, changeUserName } =
  userInfoSlice.actions;

export default userInfoSlice.reducer;
