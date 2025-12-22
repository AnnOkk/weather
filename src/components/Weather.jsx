import {useSelector} from "react-redux";

const Weather = () => {
    const weather = useSelector(state => state.weather);
    const message = useSelector(state => state.message);



    const sunsetTime = weather.sunset ? new Date(weather.sunset).toLocaleTimeString() : '';


    if (message) {
        return (
            <div className={'error'}>{message}</div>
        )
    }
    return (
        <div className={'infoWeath'}>
            <p>Location: {weather.country}, {weather.city}</p>
            <p>Temp: {weather.temp}</p>
            <p>Pressure: {weather.pressure}</p>
            <p>Sunset: {sunsetTime}</p>
        </div>
    )
}

export default Weather;