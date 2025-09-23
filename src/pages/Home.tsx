import { useEffect, useState } from "react";
import api from "../api";
import { useAuth } from "../context/AuthContext";

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
}

const Home = () => {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    api
      .get<Product[]>("/product")
      .then((res) => setProducts(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div>
      <h1>Product List</h1>
      {products.map((p) => (
        <div key={p.id}>
          <h3>{p.name}</h3>
          <p>{p.description}</p>
          <p>Rp. {p.price}</p>
        </div>
      ))}
    </div>
  );
};

export default Home;
