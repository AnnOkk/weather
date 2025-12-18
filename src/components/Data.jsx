import Form from "./Form.jsx";
import Weather from "./Weather.jsx";
import {useDispatch, useSelector} from "react-redux";
import {fetchWeather} from "../actions/weatherActions.js";


const Data = () => {


    const dispatch = useDispatch();
    const weather = useSelector((state) => state.weather); //?
    const message = useSelector((state) => state.message);





    return (
        <div>
            <Form getWeather={(city)=>dispatch(fetchWeather(city))}/>
            <Weather weather={weather} message={message}/>
        </div>
    )
}

export default Data;