import {applyMiddleware, createStore} from "redux";
import {weatherReducer} from "../reducer/weatherReducer.js";
import logger from "redux-logger";
import {thunk} from "redux-thunk";


const initialState = {
    weather: {},
    status:'loading',
    message: 'Enter city name'

}

export const store = createStore(weatherReducer,initialState,applyMiddleware(thunk,logger))