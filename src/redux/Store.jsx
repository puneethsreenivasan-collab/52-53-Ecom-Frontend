
import { configureStore } from "@reduxjs/toolkit";

import Abc from "./CartSlice"


export const Store = configureStore({
    reducer:{
   
        cart :Abc

    }

}

)