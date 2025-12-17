export const PUT_WEATHER = 'PUT_WEATHER';
export const PUT_MESSAGE = 'PUT_MESSAGE';

export const putWeather = (weather) => ({
    type: PUT_WEATHER,
    payload:
        weather,

});

export const putMessage = (message) => ({
        type: PUT_MESSAGE,
        payload: message
})