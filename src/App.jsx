import React from 'react';
import WeatherDashboard from './components/WeatherDashboard';

const App = () => {
  return (
    <div className="min-h-screen bg-blue-100">
      <h1 className="text-3xl font-bold text-center py-8">🌤️ Weather Dashboard</h1>
      <WeatherDashboard />
    </div>
  );
};

export default App;
