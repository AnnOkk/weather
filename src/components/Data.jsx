import Form from "./Form.jsx";
import Weather from "./Weather.jsx";
import {api_key, base_url} from "../utils/constants.js";
import {useDispatch, useSelector} from "react-redux";
import {putMessage, putWeather} from "../actions/weatherActions.js";


const Data = () => {


    const dispatch = useDispatch();
    const weather = useSelector((state) => state.weather);
    const message = useSelector((state) => state.message);


    const fetchWeather = city => {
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

    return (
        <div>
            <Form getWeather={fetchWeather}/>
            <Weather weather={weather} message={message}/>
        </div>
    )
}

export default Data;