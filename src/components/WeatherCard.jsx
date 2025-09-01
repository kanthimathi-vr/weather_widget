import React from 'react';

const WeatherCard = ({ city, temperature, condition = 'Sunny' }) => {
  const weatherMessage = temperature > 30 ? 'Hot Day 🌞' : 'Cool Day ❄️';

  const conditionIcons = {
    Sunny: '☀️',
    Rainy: '🌧️',
    Cloudy: '☁️',
  };

  return (
    <div className="w-72 bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition">
      <h2 className="text-xl font-bold text-center">{city}</h2>
      <p className="text-center text-2xl mt-2">{temperature}°C</p>
      <p className="text-center text-gray-600 mt-1">{weatherMessage}</p>
      <p className="text-center text-4xl mt-4">
        {conditionIcons[condition] || '☀️'}
      </p>
      <p className="text-center text-gray-500 mt-2">{condition}</p>
    </div>
  );
};

export default WeatherCard;
