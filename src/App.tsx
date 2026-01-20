import { useEffect, useState } from "react";

type Restaurant = {
  id: number;
  name: string;
  cuisine: string;
};

function App() {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchRestaurants = async () => {
      try {
        const response = await fetch("http://localhost:3001/restaurants");

        if (!response.ok) {
          throw new Error("Failed to fetch restaurants");
        }

        const data: Restaurant[] = await response.json();
        setRestaurants(data);
      } catch (err) {
        setError((err as Error).message);
      } finally {
        setLoading(false);
      }
    };

    fetchRestaurants();
  }, []);

  if (loading) {
    return <p>Loading restaurants...</p>;
  }

  if (error) {
    return <p>Error: {error}</p>;
  }

  return (
    <div>
      <h1>Restaurants</h1>
      <ul>
        {restaurants.map((restaurant) => (
          <li key={restaurant.id}>
            {restaurant.name} – {restaurant.cuisine}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
