import {PUT_MESSAGE, PUT_WEATHER} from "../actions/weatherActions.js";

export const weatherReducer = (state, action) => {
    switch (action.type) {
        case PUT_WEATHER:
            return {...state, weather: action.payload};
            case PUT_MESSAGE:
                return {...state, message: action.payload};
            default:
                return state;
    }
}