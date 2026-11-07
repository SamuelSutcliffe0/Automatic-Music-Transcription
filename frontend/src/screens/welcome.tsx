import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Alert,
    Box,
    Button,
    Card,
    Stack,
    TextField,
    Typography,
} from "@mui/material";

const Welcome: React.FC = () => {
    const navigate = useNavigate();
    const [username, setUsername] = useState("");
    const [error, setError] = useState("");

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

    const redirect = useNavigate();

    const handleSessionUser = async () => {
        setError("");
        try {
            const res = await fetch("http://localhost:5000/welcome", {
                method: "GET",
                credentials: "include"
            });

            const data = await res.json();
            if (data.error) return setError(data.error);
            if (data.message) return setUsername(data.message);
        } catch {
            setError("Something went wrong. Please try again.");
        }
    };

    useEffect(() => {
        handleSessionUser();
    }, []);

    return (
        <Box sx={{ minHeight: "100vh", display: "flex", justifyContent: "center", alignItems: "center", padding: 2,}}>
            <Card>
                <Stack spacing={2}>
                {error && <Alert severity="error">{error}</Alert>}
                <Typography variant="h1">
                    Welcome {username}!
                </Typography>
                <Button onClick={() => redirect("/tabs")}>
                    View Your Tabs
                </Button>
                <Button onClick={() => redirect("/groups")}>
                    View Your Groups
                </Button>
                <Button onClick={() => redirect("/upload")}>
                    Upload A New Tab
                </Button>
                <Button onClick={handleLogout}>
                    Logout
                </Button>
                </Stack>
            </Card>
        </Box>
    );
};

export default Welcome;
