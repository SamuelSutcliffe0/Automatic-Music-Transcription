import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    Alert,
    Box,
    Button,
    Card,
    Stack,
    TextField,
    Typography,
} from "@mui/material";

const Login: React.FC = () => {

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const redirect = useNavigate();

    const handleSubmit = async (event: React.FormEvent) => {

        event.preventDefault();
        setError("");

        try {

            const res = await fetch("http://localhost:5000/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                credentials: "include",
                body: JSON.stringify({
                    username,
                    password,
                }),
            });

            const data = await res.json();

            if (data.error) {
                setError(data.error);
                return;
            }

            if (data.message === "Login Successful") {
                redirect("/welcome");
            }

        } catch {
            setError("Something went wrong. Please try again.");
        }
    };

    return (
        <Box sx={{ minHeight: "100vh", display: "flex", justifyContent: "center", alignItems: "center", padding: 2,}}>
            <Card>
                <form onSubmit={handleSubmit}>
                    <Stack spacing={2}>
                        <Typography variant="h1">
                            Login
                        </Typography>
                            {error && (
                            <Alert severity="error">
                                {error}
                            </Alert>)}
                        <TextField
                            label="Username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}/>
                        <TextField
                            label="Password"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}/>
                        <Button type="submit">
                            Log In
                        </Button>
                        <Button
                            variant="text"
                            onClick={() => redirect("/signup")}>
                            No Account Yet? Sign Up Here
                        </Button>
                        <Button
                            variant="text"
                            onClick={() => redirect("/")}>
                            Home
                        </Button>
                    </Stack>
                </form>
            </Card>
        </Box>
    );
};

export default Login;