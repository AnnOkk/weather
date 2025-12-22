import {configureStore} from "@reduxjs/toolkit";
import weather from "../features/weather/weatherSlice.js";
import message from "../features/message/messageSlice.js";




// type State = {
//   weatherInfo: object,
//   message: string
// }


export const store = configureStore({
    reducer: {
        weather,
        message

    }
})