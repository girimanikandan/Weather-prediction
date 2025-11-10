/*import Cloudy from './assets/Cloudy.png'
import Sunny from './assets/Sunny.png'
import Rainy from './assets/Rainy.png'
import Humid from './assets/Humid.png'
import image from './assets/image.png'

import './index.css'
import { useEffect, useState } from 'react'
const WeatherDetails = ({data})=>{
  const {icon,temp,city,climate,humidity} = data;
  return(
    <>
    <div className='image'>
    <img className='rt' src={icon} alt= "Image"  />
    </div>
    <div className='city'>
       <h1>{city}</h1>
    </div>
    <div className='temp'>
       <h1>{temp}°C</h1>
    </div>
    <div className='climate'>
      <h2>{climate}</h2>
    </div>
    <div className='humidity'>
      <h2>Humidity :{humidity}%</h2>
    </div>
    </>
  )
}
export default function App() {
  const[text,SetText] = useState()
  const[icon,SetIcon] = useState(image);
  const[temp,SetTemp] = useState(0);
  const[city,SetCity] = useState("CITY");
  const[climate,SetClimate] = useState("CLIMATE");
  const[humidity,SetHumidity] = useState(0);
  const handleCity = (e) => {e.target.value};
  const[weather,SetWeather] = useState([]);
  useEffect(()=>{
    fetch("./data/dummyWeatherData.json")
    .then((json) => SetWeather(json.weatherDataList) )
    .catch((error) => console.error('Error fetching weather data:', error));

  },[])
  SetTemp(data.temp);
  SetCity(data.city);
  SetClimate(data.climate);
  SetHumidity(data.humidity);
  return (
    <>
    <div className='container'>
      <div className='input-container'>
        <h1>Weather info</h1>
        <input type = "text" className='cityInput' placeholder='Enter a state' onChange={handleCity} value={text}></input>
        <button className='btn'onClick={() =>search()}>Search</button>
      </div>
      <WeatherDetails icon = {icon} city={city} temp={temp} climate={climate} humidity={humidity}/>
    </div>
    </>
     
  );
} */
