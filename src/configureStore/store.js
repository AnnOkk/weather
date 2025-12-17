import {applyMiddleware, createStore} from "redux";
import {weatherReducer} from "../reducer/weatherReducer.js";
import {loggerEnhancers} from "../enhancers/loggerEnhancers.js";
import {thunkEnhancers} from "../enhancers/thunkEnhancer.js";


const initialState = {
    weather: 'Loading...', //TODO this is object!
    message: 'Enter city name'

}

export const store = createStore(weatherReducer,initialState,applyMiddleware(thunkEnhancers,loggerEnhancers)) //TODO +reducer