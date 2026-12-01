import { configureStore } from "@reduxjs/toolkit";
import reduce from "./slice";

export const  store = configureStore({
    reducer : {
        auth : reduce
}
})