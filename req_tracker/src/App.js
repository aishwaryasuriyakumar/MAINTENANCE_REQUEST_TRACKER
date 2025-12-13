import './App.css';
import { Outlet } from 'react-router-dom';
import { useEffect, useState } from 'react';
import Header from './Components/header';

function App() {
  let [data, setData] = useState([]);

  useEffect(() => {
    const fetchRequestDetails = async () => {
      try {
        const response = await fetch("http://localhost:3000/Request.json");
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
