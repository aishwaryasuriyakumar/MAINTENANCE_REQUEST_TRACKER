import './App.css';
import { Outlet } from 'react-router-dom';
import Header from './Components/Header';
import { useEffect, useState } from 'react';

function App() {
  let [data, setData] = useState([]);

  useEffect(() => {
    const fetchRequestDetails = async () => {
      try {
        const response = await fetch("http://localhost:3000/Requests.json");
        const r = await response.json();
        setData(r);
      } catch (err) {}
    };
    fetchRequestDetails();
  }, []);

  console.log(data);

  return (
    <div className="App">
      <Header></Header>
      <Outlet context={{ data }}></Outlet>
    </div>
  );
}

export default App;
