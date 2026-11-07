import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
    Alert,
    Box,
    Button,
    Card,
    Stack,
    TextField,
    Typography,
    Fab,
} from "@mui/material";
 
const Groups: React.FC = () => {
    const redirect = useNavigate();
    const [error, setError] = useState("");
    const [groups, setGroups ] = useState("");
    const [message, setMessage] = useState("Loading...");
    const [spacing, setSpacing] = useState(2);

    const handleDisplayGroups = async () => {
        setError("");
        try {
            const res = await fetch("http://localhost:5000/display_groups", {
                method: "GET",
                credentials: "include"
            });
            const data = await res.json();
            if (data.error) return setError(data.error);
            if (data.message) return setGroups(data.message), setMessage(""), setSpacing(0);
        } catch {
            setError("Something went wrong. Please try again.");
        }
    };

    useEffect(() => {
            handleDisplayGroups();
        }, []);
    

    return (
        <Box sx={{ minHeight: "100vh", display: "flex", justifyContent: "center", alignItems: "center", padding: 2,}}>
            <Stack spacing={spacing}>
                {error && <Alert severity="error">{error}</Alert>}
                <Typography variant="h1">
                    Groups:
                </Typography>
                <Typography variant="body2">
                    {message}
                </Typography>
                <Typography variant="body2">
                    {groups}
                </Typography>
                {message !== "Loading..." && 
                <Fab
                    onClick={() => redirect("/welcome")}
                    sx={{display: "flex", justifyContent: "center", alignItems: "center", padding: 2, position: "fixed"}}>
                    Back
                </Fab>}
            </Stack>
        </Box>
        
    );

};
 
export default Groups;    