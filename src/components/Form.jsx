import {useState} from "react";

const Form = ({getWeather}) => {
 const [city,setCity] = useState('');

    const handleClickSubmit = e => {
        e.preventDefault();// otmena default povedenie
        getWeather(city)
        setCity('')

    }
    return (
        <form onSubmit={handleClickSubmit}>
            <input type={'text'}
                   value={city}
            onChange={e => setCity(e.target.value)}
            />
            <button type={'submit'}> Get weather</button>



        </form>
    )
}

export default Form;