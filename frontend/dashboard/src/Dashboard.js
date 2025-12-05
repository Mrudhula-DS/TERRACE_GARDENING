import React, { useEffect, useState } from "react";
import axios from "axios";
import mqtt from "mqtt";
import "./Dashboard.css";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement
} from "chart.js";

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement);

export default function Dashboard() {
  // Live readings
  const [humidity, setHumidity] = useState("--");
  const [temperature, setTemperature] = useState("--");
  const [moisture, setMoisture] = useState("--");

  // Graph data
  const [tempData, setTempData] = useState([]);
  const [moistureData, setMoistureData] = useState([]);
  const [labels, setLabels] = useState([]);

  // BUTTON: Irrigation
  const irrigate = () => {
    axios.post("http://localhost:8000/api/irrigate/")
      .then(res => alert(res.data.status));
  };

  // BUTTON: Solar Irrigation
  const solarWater = () => {
    axios.post("http://localhost:8000/api/solar/")
      .then(res => alert(res.data.status));
  };

  // BUTTON: Plant Status
  const plantStatus = () => {
    axios.get("http://localhost:8000/api/plant-status/")
      .then(res => alert(res.data.plant_status));
  };

  // Separate Sensor Controls
  const humiditySensorOn = () => axios.post("http://localhost:8000/api/humidity/on/");
  const humiditySensorOff = () => axios.post("http://localhost:8000/api/humidity/off/");
  const moistureSensorOn = () => axios.post("http://localhost:8000/api/moisture/on/");
  const moistureSensorOff = () => axios.post("http://localhost:8000/api/moisture/off/");

  // Connect to MQTT broker
  useEffect(() => {
    const client = mqtt.connect("mqtt://localhost:1883");

    client.on("connect", () => {
      client.subscribe("sensors/humidity");
      client.subscribe("sensors/temperature");
      client.subscribe("sensors/moisture");
    });

    client.on("message", (topic, message) => {
      const value = message.toString();
      const time = new Date().toLocaleTimeString();

      if (topic === "sensors/humidity") setHumidity(value);

      if (topic === "sensors/temperature") {
        setTemperature(value);
        setTempData(prev => [...prev.slice(-19), value]);
        setLabels(prev => [...prev.slice(-19), time]);
      }

      if (topic === "sensors/moisture") {
        setMoisture(value);
        setMoistureData(prev => [...prev.slice(-19), value]);
      }
    });

    return () => client.end();
  }, []);

  return (
    <div className="container">
      <h1 className="title">SMART FARM DASHBOARD</h1>

      <div className="layout">

        {/* LEFT SIDEBAR BUTTONS */}
        <div className="sidebar">
          <button onClick={irrigate}>Irrigate</button>
          <button onClick={solarWater}>Solar-Watering</button>
          <button onClick={plantStatus}>Plant Status</button>
        </div>

        {/* MAIN BODY */}
        <div className="main">

          {/* SENSOR CIRCLES */}
          <div className="circle-container">

            {/* Humidity + Temp Sensor */}
            <div className="circle">
              <h3>Humidity & Temp</h3>
              <p>Humidity: {humidity}%</p>
              <p>Temp: {temperature}°C</p>

              {/* ON/OFF buttons */}
              <div style={{ marginTop: "10px" }}>
                <button onClick={humiditySensorOn}>ON</button>
                <button onClick={humiditySensorOff}>OFF</button>
              </div>
            </div>

            {/* Moisture Sensor */}
            <div className="circle">
              <h3>Moisture</h3>
              <p>{moisture}%</p>

              {/* ON/OFF buttons */}
              <div style={{ marginTop: "10px" }}>
                <button onClick={moistureSensorOn}>ON</button>
                <button onClick={moistureSensorOff}>OFF</button>
              </div>
            </div>

          </div>

          {/* GRAPHS */}
          <div className="charts">
            <div className="chart">
              <h3>Temperature</h3>
              <Line
                data={{
                  labels: labels,
                  datasets: [
                    {
                      label: "Temperature (°C)",
                      data: tempData,
                      borderColor: "orange",
                      fill: false
                    }
                  ]
                }}
              />
            </div>

            <div className="chart">
              <h3>Moisture</h3>
              <Line
                data={{
                  labels: labels,
                  datasets: [
                    {
                      label: "Moisture (%)",
                      data: moistureData,
                      borderColor: "blue",
                      fill: false
                    }
                  ]
                }}
              />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
