import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import api from "../api";

interface Category {
  id: number;
  name: string;
  description: string;
}

const AdminCategories = () => {
  const { token } = useAuth();
  const [categories, setCategories] = useState<Category[]>([]);
  const [newCategory, setNewCategory] = useState({
    name: "",
    description: "",
  });

  useEffect(() => {
    api
      .get("/category", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setCategories(res.data));
  }, [token]);

  const handleCreate = async () => {
    await api.post("/category", newCategory, {
      headers: { Authorization: `Bearer ${token}` },
    });

    setNewCategory({ name: "", description: "" });

    const res = await api.get("/category", {
      headers: { Authorization: `Bearer ${token}` },
    });
    setCategories(res.data);
  };

  const handleUpdate = async (id: number, updated: Category) => {
    await api.put(`/category/${id}`, updated, {
      headers: { Authorization: `Bearer ${token}` },
    });

    const res = await api.get("/category", {
      headers: { Authorization: `Bearer ${token}` },
    });
    setCategories(res.data);
  };

  const handleDelete = async (id: number) => {
    await api.delete(`/category/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    const res = await api.get("/category", {
      headers: { Authorization: `Bearer ${token}` },
    });
    setCategories(res.data);
  };

  return (
    <div>
      <h2>Admin Category Management</h2>

      <div>
        <h3>Create Category</h3>
        <input
          type="text"
          value={newCategory.name}
          onChange={(e) =>
            setNewCategory((prev) => ({ ...prev, name: e.target.value }))
          }
          placeholder="Category Name"
          required
        />
        <input
          type="text"
          value={newCategory.description}
          onChange={(e) =>
            setNewCategory((prev) => ({ ...prev, description: e.target.value }))
          }
          placeholder="Description"
          required
        />
        <button onClick={handleCreate}>Create</button>
      </div>

      <div>
        <h3>Existing Categories</h3>
        {categories.map((c) => (
          <div key={c.id} style={{ marginBottom: "1rem" }}>
            <input
              type="text"
              value={c.name}
              onChange={(e) =>
                setCategories((prev) =>
                  prev.map((cat) =>
                    cat.id === c.id ? { ...cat, name: e.target.value } : cat
                  )
                )
              }
              placeholder="Name"
            />
            <input
              type="text"
              value={c.description}
              onChange={(e) =>
                setCategories((prev) =>
                  prev.map((cat) =>
                    cat.id === c.id
                      ? { ...cat, description: e.target.value }
                      : cat
                  )
                )
              }
              placeholder="Description"
            />
            <button onClick={() => handleUpdate(c.id, c)}>Update</button>
            <button onClick={() => handleDelete(c.id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminCategories;
