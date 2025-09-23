import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import api from "../api";

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  imageUrl: string;
  categoryId: string;
}

interface Category {
  id: string;
  name: string;
}

const AdminProducts = () => {
  const { token } = useAuth();
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [newProduct, setNewProduct] = useState<Omit<Product, "id">>({
    name: "",
    description: "",
    price: 0,
    stock: 0,
    imageUrl: "",
    categoryId: "",
  });

  useEffect(() => {
    const fetchData = async () => {
      const [productRes, categoryRes] = await Promise.all([
        api.get("/product", {
          headers: { Authorization: `Bearer ${token}` },
        }),
        api.get("/category", {
          headers: { Authorization: `Bearer ${token}` },
        }),
      ]);
      setProducts(productRes.data);
      setCategories(categoryRes.data);
    };

    fetchData();
  }, [token]);

  const handleCreate = async () => {
    await api.post("/product", newProduct, {
      headers: { Authorization: `Bearer ${token}` },
    });

    setNewProduct({
      name: "",
      description: "",
      price: 0,
      stock: 0,
      imageUrl: "",
      categoryId: "",
    });

    const res = await api.get("/product", {
      headers: { Authorization: `Bearer ${token}` },
    });
    setProducts(res.data);
  };

  const handleUpdate = async (id: string, updated: Product) => {
    const { id: _, ...payload } = updated;
    await api.put(`/product/${id}`, payload, {
      headers: { Authorization: `Bearer ${token}` },
    });

    const res = await api.get("/product", {
      headers: { Authorization: `Bearer ${token}` },
    });
    setProducts(res.data);
  };

  const handleDelete = async (id: string) => {
    await api.delete(`/product/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    const res = await api.get("/product", {
      headers: { Authorization: `Bearer ${token}` },
    });
    setProducts(res.data);
  };

  return (
    <div>
      <h2>Admin Product Management</h2>

      <div>
        <h3>Create Product</h3>
        <input
          type="text"
          value={newProduct.name}
          onChange={(e) =>
            setNewProduct((p) => ({ ...p, name: e.target.value }))
          }
          placeholder="Name"
          required
        />
        <input
          type="text"
          value={newProduct.description}
          onChange={(e) =>
            setNewProduct((p) => ({ ...p, description: e.target.value }))
          }
          placeholder="Description"
          required
        />
        <input
          type="number"
          value={newProduct.price}
          onChange={(e) =>
            setNewProduct((p) => ({ ...p, price: parseFloat(e.target.value) }))
          }
          placeholder="Price"
          required
        />
        <input
          type="number"
          value={newProduct.stock}
          onChange={(e) =>
            setNewProduct((p) => ({ ...p, stock: parseInt(e.target.value) }))
          }
          placeholder="Stock"
          required
        />
        <input
          type="text"
          value={newProduct.imageUrl}
          onChange={(e) =>
            setNewProduct((p) => ({ ...p, imageUrl: e.target.value }))
          }
          placeholder="Image URL"
          required
        />
        <select
          value={newProduct.categoryId}
          onChange={(e) =>
            setNewProduct((p) => ({ ...p, categoryId: e.target.value }))
          }
        >
          <option value="">Select Category</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
        <button onClick={handleCreate}>Create</button>
      </div>

      <div>
        <h3>Existing Products</h3>
        {products.map((p) => (
          <div key={p.id} style={{ marginBottom: "1rem" }}>
            <input
              type="text"
              value={p.name}
              onChange={(e) =>
                setProducts((prev) =>
                  prev.map((prod) =>
                    prod.id === p.id ? { ...prod, name: e.target.value } : prod
                  )
                )
              }
              placeholder="Name"
            />
            <input
              type="text"
              value={p.description}
              onChange={(e) =>
                setProducts((prev) =>
                  prev.map((prod) =>
                    prod.id === p.id
                      ? { ...prod, description: e.target.value }
                      : prod
                  )
                )
              }
              placeholder="Description"
            />
            <input
              type="number"
              value={p.price}
              onChange={(e) =>
                setProducts((prev) =>
                  prev.map((prod) =>
                    prod.id === p.id
                      ? { ...prod, price: parseFloat(e.target.value) }
                      : prod
                  )
                )
              }
              placeholder="Price"
            />
            <button onClick={() => handleUpdate(p.id, p)}>Update</button>
            <button onClick={() => handleDelete(p.id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminProducts;
