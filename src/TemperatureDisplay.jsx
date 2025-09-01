// src/TemperatureDisplay.jsx
import React, { useState } from 'react';

function TemperatureDisplay() {
  const [temperature, setTemperature] = useState('');
  const [status, setStatus] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const temp = parseFloat(temperature);
    if (isNaN(temp)) {
      setStatus('Please enter a valid number');
    } else if (temp > 30) {
      setStatus('Hot');
    } else if (temp < 15) {
      setStatus('Cold');
    } else {
      setStatus('Normal');
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-blue-50">
      <h1 className="text-3xl font-bold mb-6">Temperature Checker 🌡️</h1>
      <form onSubmit={handleSubmit} className="space-y-4 w-full max-w-sm">
        <input
          type="text"
          value={temperature}
          onChange={(e) => setTemperature(e.target.value)}
          placeholder="Enter temperature in °C"
          className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="submit"
          className="w-full px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
        >
          Check
        </button>
      </form>
      {status && (
        <p className="mt-6 text-xl font-semibold text-gray-800">
          Result: <span className="text-indigo-600">{status}</span>
        </p>
      )}
    </div>
  );
}

export default TemperatureDisplay;
