import { configureStore } from "@reduxjs/toolkit";
import reducer from "../Slice/Redusers";
const store = configureStore({
    reducer: reducer
})

export default store