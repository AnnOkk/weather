import {useDispatch} from "react-redux";
import {fetchWeather} from "../actions/weatherActions.js";
import {useState} from "react";

const Form = () => {

 const dispatch = useDispatch();
 const [city,setCity] = useState('');


    const handleClickSubmit = e => {
        e.preventDefault();//

        if(!city.trim()) return;
        // dispatch(fetchWeather(city.trim())); //
        setCity('');
    }

    return (
        <form onSubmit={handleClickSubmit}>
            <input
                type={"text"}
                name={'city'}
                value={city}
                 onChange={(e) => setCity(e.target.value)}/>
            <button
                onClick={()=>dispatch(fetchWeather(city.trim()))}
                type={'submit'}>Get Weather</button>
        </form>
    )
}

export default Form;