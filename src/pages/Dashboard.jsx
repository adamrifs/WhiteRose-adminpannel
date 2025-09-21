import React, { useState, useEffect } from "react";
import axios from "axios";
import "../css/Dashboard.css";

const Dashboard = () => {
    const [flowers, setFlowers] = useState([]);
    const [name, setName] = useState("");
    const [price, setPrice] = useState("");
    const [editId, setEditId] = useState(null);

    const fetchFlowers = async () => {
        try {
            const res = await axios.get("http://localhost:7000/api/flowers/getFlower");
            setFlowers(res.data);
            console.log(res)
        } catch (error) {
            console.log(error);
            alert("Error fetching flowers");
        }
    };

    useEffect(() => {
        fetchFlowers();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editId) {
                await axios.put(`http://localhost:7000/api/flowers/updateFlower/${editId}`, {
                    name,
                    price,
                }, { withCredentials: true });
                alert("Flower updated successfully");
            } else {
                await axios.post("http://localhost:7000/api/flowers/addFlower", { name, price }, { withCredentials: true });
                alert("Flower added successfully");
            }
            setName("");
            setPrice("");
            setEditId(null);
            await fetchFlowers();
            window.location.reload()
        } catch (error) {
            console.log(error);
        }
    };

    const handleEdit = (flower) => {
        setName(flower.name);
        setPrice(flower.price);
        setEditId(flower._id);
    };

    const handleDelete = async (id) => {
        try {
            await axios.delete(`http://localhost:7000/api/flowers/deleteFlower/${id}`, { withCredentials: true });
            alert("Flower deleted");
            fetchFlowers();
        } catch (error) {
            console.log(error);
            alert("Error deleting flower");
        }
    };

    return (
        <div className="dashboard">
            <div className="form-section">
                <h2>{editId ? "Edit Flower" : "Add Flower"}</h2>
                <form onSubmit={handleSubmit}>
                    <input
                        type="text"
                        placeholder="Flower Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />
                    <input
                        type="number"
                        placeholder="Flower Price"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        required
                    />
                    <button type="submit">{editId ? "Update" : "Add"}</button>
                </form>
            </div>

            <div className="table-section">
                <h2>Flowers List</h2>
                <table>
                    <thead>
                        <tr>
                            <th>Flower Name</th>
                            <th>Price ($)</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {flowers.map((flower) => (
                            <tr key={flower._id}>
                                <td>{flower.name}</td>
                                <td>{flower.price}</td>
                                <td>
                                    <button onClick={() => handleEdit(flower)}>Edit</button>
                                    <button onClick={() => handleDelete(flower._id)}>Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Dashboard;
