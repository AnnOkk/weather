import {createStore} from "redux";
import {weatherReducer} from "../reducer/weatherReducer.js";


const initialState = {
    weather: 'Loading...', //TODO this is object!
    message: 'Enter city name'

}

export const store = createStore(weatherReducer,initialState) //TODO +reducer