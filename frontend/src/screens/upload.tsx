import React, { useCallback, useState } from "react";
import { useNavigate } from "react-router-dom"
import { useDropzone } from "react-dropzone";
import axios from "axios";
import {
    Alert,
    Box,
    Button,
    Card,
    Stack,
    TextField,
    Typography,
} from "@mui/material";

const Upload: React.FC = () => {
    const [message, setMessage] = useState("Upload Audio Files Here (.wav)");
    const [error, setError] = useState("");
    const redirect = useNavigate()

    const onDrop = useCallback(async (acceptedFiles: File[]) => {
        setError("");
        setMessage("Loading...");

        try {
            const formData = new FormData();
            formData.append("file", acceptedFiles[0]);

            const res = await axios.post(
                "http://localhost:5000/upload_tab",
                formData,
                { headers: { "Content-Type": "multipart/form-data" }, withCredentials: true }
            );
            
            if (res.data.message === "upload successful") {
                setMessage("Upload successful");

                setTimeout(() => {
                    setMessage("Upload Audio Files Here (.wav)");
                }, 5000);
            } else if (res.data.error) {
                setError(res.data.error);
                setMessage("Upload Audio Files Here (.wav)");
            }

        } catch {
            setError("Something went wrong. Please try again.");
            setMessage("Upload Audio Files Here (.wav)");
        }
    }, []);

    const { getRootProps, getInputProps } = useDropzone({
        onDrop,
        multiple: false,
    });

    return (
        <Box sx={{ minHeight: "100vh", display: "flex", justifyContent: "center", alignItems: "center", padding: 2,}}>
            <Card>
                <Stack spacing={2}>
                    {error && <Alert severity="error">{error}</Alert>}
                    <Button {...getRootProps()}>
                        <input {...getInputProps()} />
                        <Typography variant="body2">
                            {message}
                        </Typography>
                    </Button>
                    <Button onClick={() => redirect("/welcome")}>
                        Back
                    </Button>
                </Stack>
            </Card>
        </Box>
    );
};

export default Upload;
