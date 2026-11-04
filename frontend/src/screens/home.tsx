import React from "react";
import { useNavigate } from "react-router-dom";

import {
    Box,
    Button,
    Card,
    Stack,
    Typography,
} from "@mui/material";

const Home: React.FC = () => {

    const navigate = useNavigate();
    
    return (
        <Box sx={{ minHeight: "100vh", display: "flex", justifyContent: "center", alignItems: "center", padding: 2,}}>
            <Card>
                <Stack spacing={2}>
                    <Typography variant="h1">
                        Home Page
                    </Typography>
                    <Button onClick={() => navigate("/about")}>
                        About
                    </Button>
                    <Button onClick={() => navigate("/signup")}>
                        Sign Up
                    </Button>
                    <Button onClick={() => navigate("/login")}>
                        Log In
                    </Button>
                    <Button onClick={() => navigate("/admin_login")}>
                        Admin Log In
                    </Button>
                </Stack>
            </Card>
        </Box>
    );
};

export default Home;