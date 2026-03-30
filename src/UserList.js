import React, { useEffect, useState } from "react";
import axios from "axios";

function UserList() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        axios
            .get("https://jsonplaceholder.typicode.com/users")
            .then((response) => {
                setUsers(response.data);
                setLoading(false);
            })
            .catch((error) => {
                setError("Failed to fetch data");
                setLoading(false);
            });
    }, []);

    if (loading) {
        return <h2 className="loading">Loading data...</h2>;
    }

    if (error) {
        return <h2 className="error">{error}</h2>;
    }

    return (
        <div className="user-list">
            {users.map((user) => (
                <div className="user-card" key={user.id}>
                    <h3>{user.name}</h3>
                    <p>Email: {user.email}</p>
                    <p>Phone: {user.phone}</p>
                    <p>Company: {user.company.name}</p>
                </div>
            ))}
        </div>
    );
}

export default UserList;