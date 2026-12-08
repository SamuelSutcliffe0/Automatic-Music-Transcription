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
    const [name, setName] = useState("");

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

    useEffect(() => {handleDisplayGroups();},[]);
    
    const handleCreatename = async () => {

        setError("")
        try {
            const res = await fetch("http://localhost:5000/create_new_group", {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    name
                })
            });

            const data = await res.json();

            if (data.error) {setError(data.error);
                return
            }

            setName("");
            handleDisplayGroups();
            return

        } catch {
            setError("Something went wrong. Please try again.");
        }
    };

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

                <div dangerouslySetInnerHTML={{ __html: groups }}
                style={{ fontFamily: "monospace"
                 }}/>

                <Fab
                    sx={{ position: "fixed", bottom: 20, left: 20}}
                    onClick={() => redirect("/welcome")}>
                    Back
                </Fab>

                <TextField
                sx={{ position: "fixed", bottom: 90, right: 20, height: "50px", width: "200px", varient: "standard"}}
                label="New Group Name"
                value={name}
                onChange={(e) => setName(e.target.value)}/>
                <Fab
                    sx={{ position: "fixed", bottom: 20, right: 20
                    }}
                    onClick={() => handleCreatename()}
                    color="success">
                    Create
                </Fab>

            </Stack>
        </Box>
        
    );

};

 
export default Groups;    