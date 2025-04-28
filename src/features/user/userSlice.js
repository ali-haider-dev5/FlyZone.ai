import { createSlice } from "@reduxjs/toolkit";

export const userSlice = createSlice({
    name: "user",
    initialState: {
        user: null,
        token: null,
    },
    reducers: {
        setUser: (state, action) => {
<<<<<<< HEAD
            state.user = action.payload.user;
=======
            state.user = action?.payload?.user;
            state.token = action?.payload?.token;
>>>>>>> 2ff50bc ( Node js flyzone migration completed)
        },
        logout: (state) => {
            state.user = null;
            localStorage.removeItem("authToken");

        },
    },
});

export const { setUser, logout } = userSlice.actions;
export const selectUser = (state) => state.user;
export default userSlice.reducer;
