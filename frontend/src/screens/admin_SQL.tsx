import React, { useState,useEffect } from "react";
import { useNavigate } from "react-router-dom"
import {
    Alert,
    Box,
    Button,
    Card,
    Stack,
    TextField,
    Typography,
} from "@mui/material";
 
const AdminSQLTerminal: React.FC = () => {
    const [query, setQuery] = useState("")
    const [response, setResponse] = useState("")
    const [error, setError] = useState("");
    const [stats, setStats] = useState("");
    const navigate = useNavigate();

    const handleSubmit = async (event: React.FormEvent) => {
        event.preventDefault();
        setError("");
        setResponse("");

        try {
            const res = await fetch("http://localhost:5000/admin_SQL", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                credentials: "include",
                body: JSON.stringify({
                    query
                })
            });

            const data = await res.json();

            if (data.error) return setError(data.error);
            if (data.message === "No Response")  return  setResponse("No Output");
            else return setResponse(data.message)
        } catch {
            setError("Something went wrong. Please try again.");
        }
        
    };

    const handleAdminLogout = async () => {
        setError("");
        try {
            await fetch("http://localhost:5000/admin_logout", {
                method: "POST",
                credentials: "include"
            });
            navigate("/");
        } catch {
            setError("Something went wrong. Please try again.");
        }
    };

    const handleAdminStats =  async () => {
        try {
            const res = await fetch("http://localhost:5000/admin_stats", {
                method: "GET",
                credentials: "include"
            });

            const data = await res.json();

            if (data.error) return setError(data.error);

            if (data.message) return setStats(data.message)
        } catch {
            setError("Something went wrong. Please try again.");
        }
    
    };

    useEffect(() => {handleAdminStats();},[]);

    return (
    <Box sx={{ minHeight: "100vh", display: "flex", justifyContent: "center", alignItems: "center", padding: 2,}}>
            <Card>
                <Stack spacing={2}>
                    {error && <Alert severity="error">{error}</Alert>}
                    <Typography variant="h1">
                        Admin SQL Terminal
                    </Typography>
                    <Typography variant="body2">
                        Use this terminal to make manual edits to the SQL database
                    </Typography>
                    <form onSubmit={handleSubmit}>
                        <Stack spacing={2}>
                        <TextField
                            type="text"
                            placeholder="Enter SQL Query Here"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                        />
                        <Button type="submit">Execute Query</Button>
                        </Stack>
                    </form>
                    <p dangerouslySetInnerHTML={{ __html: response }} />
                    <p dangerouslySetInnerHTML={{ __html: stats }} />
                    <Button onClick={handleAdminLogout}>Logout</Button>
            </Stack>
        </Card>
    </Box>
);

};


export default AdminSQLTerminal;