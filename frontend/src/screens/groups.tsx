import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Button from '@mui/material/Button';
import Alert from '@mui/material/Alert';
 
const Groups: React.FC = () => {
    const navigate = useNavigate();
    const [error, setError] = useState("");
    const [groups, setGroups ] = useState("");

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

    const handleDisplayGroups = async () => {
        setError("");
        try {
            const res = await fetch("http://localhost:5000/display_groups", {
                method: "GET",
                credentials: "include"
            });
            const data = await res.json();
            if (data.error) return setError(data.error);
            if (data.message) return setGroups(data.message);
            ;
        } catch {
            setError("Something went wrong. Please try again.");
        }
    };

    useEffect(() => {
            handleDisplayGroups();
        }, []);
    

    return (
        <div>
            {error && <Alert severity="error">{error}</Alert>}
            <h1>Groups:</h1>
            <p>{groups}</p>
            <li> <Link to="/welcome">Back</Link> </li>
            <Button onClick={handleLogout}>Logout</Button>
        </div>
        
    );

};
 
export default Groups;    