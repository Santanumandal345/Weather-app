import './App.css';
import React, { useState } from 'react';
import axios from 'axios';
import { Oval } from 'react-loader-spinner';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFrown } from '@fortawesome/free-solid-svg-icons';

function App() {
  const [input, setInput] = useState('');
  const [weather, setWeather] = useState({
    loading: false,
    data: {},
    error: false,
  });

  const toDateFunction = () => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const now = new Date();
    const date = `${days[now.getDay()]}, ${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear()}`;
    return date;
  };
  

  const search = async (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      setInput('');
      setWeather({ ...weather, loading: true });

      const url = `https://api.openweathermap.org/data/2.5/weather`;
      const apiKey = '8805e6d25f1d8bf1f8ace73bdd906726';

      try {
        const response = await axios.get(url, {
          params: {
            q: input,
            appid: apiKey,
            units: 'metric',
          },
        });
        console.log(response.data);
        setWeather({
          loading: false,
          data: response.data,
          error: false,
        });
      } catch (error) {
        setWeather({
          loading: false,
          data: {},
          error: true,
        });
      }
    }
  };

  return (
    <div className='App'>
      <h1 className='app-name'>SVU Weather App</h1>
      <div className='search-bar'>
        <input
          type="text"
          className='city-search'
          placeholder='Enter city name...'
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={search}
        />
      </div>

      {weather.loading && (
        <div className='loading-spinner'>
          <br />
          <Oval
            height={100}
            width={100}
            color='black'
            visible={true}
            ariaLabel='oval-loading'
            secondaryColor='#987dd1'
            strokeWidth={2}
          />
        </div>
      )}

      {weather.error && (
        <div className='error-message'>
          <FontAwesomeIcon icon={faFrown} size='2x' />
          <span style={{ fontSize: '20px', marginLeft: '10px' }}>City not found...</span>
        </div>
      )}

      {weather.data?.main && (
        <div className="weather-info">
          <div className="city-name">
            <h2>
              {weather.data.name}, <span>{weather.data.sys.country}</span>
            </h2>
          </div>

          <div className="date">
            <span>{toDateFunction()}</span>
          </div>

          <div className="icon-temp">
            <img
              src={`https://openweathermap.org/img/wn/${weather.data.weather[0].icon}@2x.png`}
              alt={weather.data.weather[0].description}
            />
            <span>
              {Math.round(weather.data.main.temp)}
              <sup className="deg">℃</sup>
            </span>
          </div>

          <div className="des-wind">
            <p>{weather.data.weather[0].description.toUpperCase()}</p>
            <p>Wind Speed: {weather.data.wind.speed} m/s</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;