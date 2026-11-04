import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Button from '@mui/material/Button';
import Alert from '@mui/material/Alert';
 
const Tabs: React.FC = () => {
    const navigate = useNavigate();
    const [error, setError] = useState("");
    const [tabs, setTabs] = useState<string[]>([]);

    const handleLogout = async () => {
        setError("");
        try {
            await fetch("http://localhost:5000/logout", {
                method: "POST",
                credentials: "include"
            });
            navigate("/");
        } catch {
            setError("Something went wrong. Please try again.");
        }
    };

    const handleDisplayTabs = async () => {
        setError("");
        try {
            const res = await fetch("http://localhost:5000/display_tabs", {
                method: "GET",
                credentials: "include" 
            });
            const data = await res.json();
            if (data.error) return setError(data.error);
            if (data.message) {
                const arr = Object.keys(data.message).map(key => data.message[key]);
                setTabs(arr);
        }} catch {
            setError("Something went wrong. Please try again.");
        }
    };

    useEffect(() => {
        handleDisplayTabs();
    }, []);

    return (
        <div>
            {error && <Alert severity="error">{error}</Alert>}
            <h1>Tabs:</h1>

            <p>
                {tabs.map((formatted, index) => (
                    <pre key={index} style={{ marginBottom: "20px", fontFamily: "monospace" }}>
                        Tab {index}: <br/>{formatted}
                    </pre>
                ))}
            </p>

            <li><Link to="/welcome">Back</Link></li>
            <Button onClick={handleLogout}>Logout</Button>
        </div>
    );
};
 
export default Tabs;
