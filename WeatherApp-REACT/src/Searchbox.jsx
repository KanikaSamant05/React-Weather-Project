import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { useState } from 'react';
import "./SearchBox.css";

export default function SearchBox({updateInfo}) {
  let [city, setCity] = useState("");
  let [error,setError]= useState(false);
  const API_URL = "https://api.openweathermap.org/data/2.5/weather";
  const API_KEY = "f50f884a3a02fbd920f0aefa2a2f634e";

  // const API_KEY = "a3704357f29a622debc9ca353b9ba377";

  let getWeatherInfo = async () => {
    try{
    let response = await fetch(
      `${API_URL}?q=${city}&appid=${API_KEY}&units=metric`
    );
    let jsonResponse = await response.json();
    let res = {
      city:city,
      temp: jsonResponse.main.temp,
      tempMin: jsonResponse.main.temp_min,
      tempMax: jsonResponse.main.temp_max,
      humidity: jsonResponse.main.humidity,
      feelsLike: jsonResponse.main.feels_like,
      weather: jsonResponse.weather[0].description,
    };

    console.log("Weather Data:", res);
    return res;
    }catch(err){
      throw err;
    } 
  };

  let handleChange = (evt) => {
    setCity(evt.target.value);
  };

  let handleSubmit = async(evt) => {
    try{
    evt.preventDefault();
    setCity("");        
    let newInfo= await getWeatherInfo();   
    updateInfo(newInfo);
    }catch(err){
      setError(true);
    }
  };

  return (
    <div className="SearchBox">
      <form onSubmit={handleSubmit}>
        <TextField
          id="city"
          label="City name"
          variant="outlined"
          required
          value={city}
          onChange={handleChange}
        />
        <br /><br />
        <Button variant="contained" type="submit">Search</Button>
        {error && <p style={{color:"red"}}>No such place exists!</p>}
      </form>
    </div>
  );
}
