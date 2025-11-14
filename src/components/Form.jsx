import {useState} from "react";

const Form = ({getWeather}) => {


    const handleClickSubmit = e => {
        e.preventDefault();// otmena default povedenie
        const city = e.currentTarget.city.value.trim();
        getWeather(city)

    }
    return (
        <form onSubmit={handleClickSubmit}>
            <input type={'text'} name={'city'}  />
            <button type={'submit'}> Get weather</button>



        </form>
    )
}

export default Form;