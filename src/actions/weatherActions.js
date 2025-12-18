import {api_key, base_url} from "../utils/constants.js";

export const PUT_WEATHER = 'PUT_WEATHER';
export const PUT_MESSAGE = 'PUT_MESSAGE';
export const SET_STATUS = 'SET_STATUS';


export const putWeather = (weather) => ({
    type: PUT_WEATHER,
    payload: weather,

});

export const setStatus = (status) => ({
    type: SET_STATUS,
    payload: status,
})

export const putMessage = (message) => ({
        type: PUT_MESSAGE,
        payload: message
})

export const fetchWeather = city => {
    return dispatch => {
        dispatch(putWeather('Pending'));

        fetch(`${base_url}?q=${city}&appid=${api_key}&units=metric`)
            .then(res => res.json())
            .then(data => {
                dispatch(putWeather({

                    country: data.sys.country,
                    city: data.name,
                    temp: data.main.temp,
                    pressure: data.main.pressure,
                    sunset: new Date(data.sys.sunset * 1000)
                }));

                dispatch(putMessage(''));
            })
            .catch(e => {
                console.log(e);
                dispatch(putMessage('Enter correct city name'));
                dispatch(putWeather({}));

            });
    }
}

