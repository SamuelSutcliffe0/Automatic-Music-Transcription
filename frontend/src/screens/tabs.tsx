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
 
const Tabs: React.FC = () => {
    const redirect = useNavigate();
    const [error, setError] = useState("");
    const [message, setMessage] = useState("Loading...");
    const [spacing, setSpacing] = useState(2);
    const [tabs, setTabs] = useState<string[]>([]);

    const handleDisplayTabs = async () => {
        setError("");
        try {
            const res = await fetch("http://localhost:5000/display_tabs", {
                method: "GET",
                credentials: "include" 
            });
            const data = await res.json();
            if (data.error) return setError(data.error);
            if (data.message && Object.keys(data.message).length > 0) {
                const arr = Object.keys(data.message).map(key => data.message[key]);
                setTabs(arr)
                setMessage("")
                setSpacing(0) 
            }
            else return setMessage("Your Tabs Will Appear Once Uploaded");
        } catch {
            setError("Something went wrong. Please try again.");
        }
    };

    useEffect(() => {
        handleDisplayTabs();
    }, []);

    return (
        <Box sx={{ minHeight: "100vh", display: "flex", justifyContent: "center", alignItems: "center", padding: 2,}}>
            <Stack spacing={spacing}>
                {error && <Alert severity="error">{error}</Alert>}
                <Typography variant="h1">
                    Tabs:
                </Typography>
                <Typography variant="body2">
                    {message}
                </Typography>
                <Typography variant="body2">
                    {tabs.map((formatted, index) => (
                        <pre key={index} style={{ marginBottom: "20px", fontFamily: "monospace" }}>
                            Tab {index}: <br/>{formatted}
                        </pre>
                    ))}
                </Typography>
                {message === "Your Tabs Will Appear Once Uploaded" && 
                <Fab
                    onClick={() => redirect("/upload")}>
                    Upload Your First Tab
                </Fab>}
            </Stack>
            {message === "" && 
            <Fab
                onClick={() => redirect("/welcome")}
                sx={{display: "flex", justifyContent: "center", alignItems: "center", padding: 2, position: "fixed"}}>
                Back
            </Fab>}
        </Box>
    );
};
 
export default Tabs;
