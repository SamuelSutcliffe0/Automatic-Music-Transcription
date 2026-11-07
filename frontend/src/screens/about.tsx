import React from "react";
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
 
const About: React.FC = () => {

    const redirect = useNavigate();

    return (
        <Box sx={{ minHeight: "100vh", display: "flex", justifyContent: "center", alignItems: "center", padding: 2,}}>
            <Card>
                <Stack spacing={2}>
                    <Typography variant="h1">
                        Automatic-Music-Transcription
                    </Typography>
                    <Typography variant="body2">
                        Explore the world of Automatic Music Transcription for guitar. With this helpful tool, guitar melodies can be tranformed into convoinient tablature form, ready for whatever project you require. By utilising Constant-Q-Tranform, this site turns time domain audio tracks into frequency domain, before extracting the note using pitch detection.
                    </Typography>
                    <Button onClick={() => redirect("/signup")}>
                        Sign Up Now
                    </Button>
                    <Button
                        variant="text"
                        onClick={() => redirect("/")}>
                        Home
                    </Button>
                </Stack>
            </Card>
        </Box>
        
    );

};
 
export default About;    