import './App.css'
import { useEffect, useState } from "react"
import PositionsList from './components/PositionsList'

function App() {

  const [positions, setPositions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPositions = async () => {
      try {
        const response = await fetch("https://botfilter-h5ddh6dye8exb7ha.centralus-01.azurewebsites.net/api/jobs/get-list");

        if (!response.ok) {
          throw new Error("Failed to fetch positions");
        }

        const data = await response.json();
        setPositions(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPositions();
  }, []);

  if (loading) return <p>Loading positions...</p>;
  if (error) return <p>Error: {error}</p>;

  const positionsFromApi = [
    { id: 1, title: "Frontend Developer" },
    { id: 2, title: "Backend Developer" },
    { id: 3, title: "Full Stack Developer" },
  ]

  return (
    <PositionsList positions={positions} />
  )
}

export default App
