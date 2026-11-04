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

const Signup: React.FC = () => {

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [confirm_password, setConfirmPassword] = useState("");
    const [error, setError] = useState("");

    const redirect = useNavigate();

    const handleSubmit = async (event: React.FormEvent) => {

        event.preventDefault();
        setError("");

        try {

            const res = await fetch("http://localhost:5000/signup", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    username,
                    password,
                    confirm_password,
                }),
            });

            const data = await res.json();

            if (data.error) {
                setError(data.error);
                return;
            }

            if (data.message === "Signup Successful") {
                redirect("/login");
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
                            Sign Up
                        </Typography>
                            {error && (
                            <Alert severity="error">
                                {error}
                            </Alert>)}
                        <TextField
                            label="Username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}/>
                        <Typography variant="body2">
                            Usernames must start with a capital letter.
                        </Typography>
                        <Typography variant="body2">
                            Usernames must contain only alphanumerics and underscores.
                        </Typography>
                        <TextField
                            label="Password"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}/>
                        <TextField
                            label="Confirm Password"
                            type="password"
                            value={confirm_password}
                            onChange={(e) => setConfirmPassword(e.target.value)}/>
                        <Typography variant="body2">
                            Passwords must contain at least 3 of:
                            uppercase, lowercase, special character, or digit.
                        </Typography>
                        <Typography variant="body2">
                            Passwords must be at least 8 characters long.
                        </Typography>
                        <Typography variant="body2">
                            Passwords must not contain your username.
                        </Typography>

                        <Button type="submit">
                            Sign Up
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

export default Signup;