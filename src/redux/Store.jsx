
import { configureStore } from "@reduxjs/toolkit";

import Abc from "./cartSlice"


export const Store = configureStore({
    reducer:{
   
        cart :Abc

    }

}

)