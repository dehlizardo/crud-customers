import React, { useEffect, useState } from "react";
import axios from "axios";
import '../css/crud.css';

function CustomersList() {
    const [customers, setCustomers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchCustomers = async () => {
        try {
            setLoading(true);
            const response = await axios.get("http://localhost:3000/api/customers");
            setCustomers(response.data);
            setError(null);
        } catch (err) {
            setError("Failed to fetch customers.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const loadCustomers = async () => {
            await fetchCustomers();
        };

        loadCustomers();
    }, []);

    if (loading) return <p>Loading customers...</p>;
    if (error) return <p>{error}</p>;

    return (
        <div>
            <h2>Customers List</h2>
            {customers.length === 0 ? (
                <p>No customers found.</p>
            ) : (
                <ul>
                    {customers.map((customer) => (
                        <li key={customer.id}>
                            {customer.name} - {customer.email}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}

export default CustomersList;
