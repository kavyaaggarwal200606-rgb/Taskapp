import { createSlice } from "@reduxjs/toolkit";


const initialstate = {
    status : false,
    userdata : null
}

const slice = createSlice({
    name : "auth",
    initialstate , 
    reducers : {
        login : (state , action) => {
            state.status = true;
            state.userdata = action.payload.userData;
        },

        logout : (state) => {
            state.status = false;
            state.userdata = null
        }
    }
})


export const {login , logout} = slice.actions;

const reduce = slice.reducer;
export default reduce;