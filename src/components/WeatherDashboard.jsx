import React from 'react';
import WeatherCard from './WeatherCard';

const cities = [
  { city: 'Delhi', temperature: 39, condition: 'Sunny' },
  { city: 'Mumbai', temperature: 28, condition: 'Rainy' },
  { city: 'Shimla', temperature: 18, condition: 'Cloudy' },
  { city: 'Bangalore', temperature: 22 }, // no condition → should use default "Sunny"
];

const WeatherDashboard = () => {
  return (
    <div className="p-6 flex flex-wrap justify-center gap-6">
      {cities.map((weather, index) => (
        <WeatherCard key={index} {...weather} />
      ))}
    </div>
  );
};

export default WeatherDashboard;
