import SearchBox from "./Searchbox"
import InfoBox from "./InfoBox";
import { useState } from "react";
import "./SearchBox.css";
export default function WeatherApp(){
    const[weatherInfo,setWeatherInfo] = useState({
       city:"Delhi",
       feelsLike:20.25,
       humidity: 40,
       temp: 21.05,
       tempMax: 21.05,
       tempMin: 21.05,
       weather:"haze",
    })

    let updateInfo = (newInfo)=>{
        setWeatherInfo(newInfo);
    };
    return (
        <div style={{textAlign: "center"}}>
            <h1 className="heading">Weather App</h1>
            <SearchBox updateInfo={updateInfo}/>
            <InfoBox info={weatherInfo}/>
        </div>
    );
}