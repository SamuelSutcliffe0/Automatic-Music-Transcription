import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import {
    Alert,
    Box,
    Card,
    Stack,
    Typography,
    Fab,
    Checkbox,
    FormControlLabel,
    FormGroup
} from "@mui/material";

interface TabData {
    tab_id: number;
    tab: string;
}

interface GroupEntry {
    group_id: number;
    group_name: string;
    checked: boolean;
}

const Tabs: React.FC = () => {

    const redirect = useNavigate();

    const [error, setError] = useState("");
    const [message, setMessage] = useState("Loading...");

    const [tabs, setTabs] = useState<TabData[]>([]);
    const [entries, setEntries] = useState<GroupEntry[]>([]);

    const [managingTab, setManagingTab] = useState<number | null>(null);

    const handleDisplayTabs = async () => {

        setError("");

        try {

            const res = await fetch(
                "http://localhost:5000/display_tabs",
                {
                    method: "GET",
                    credentials: "include"
                }
            );

            const data = await res.json();

            if (data.error) {
                setError(data.error);
                return;
            }

            setTabs(data.message);

            if (data.message.length === 0) {
                setMessage("Your Tabs Will Appear Once Uploaded");
            }
            else {
                setMessage("");
            }

        } catch {
            setError("Something went wrong. Please try again.");
        }
    };

    const handleGroupControl = async (tab_id: number) => {

        setError("");

        try {

            const res = await fetch(
                "http://localhost:5000/get_entries",
                {
                    method: "POST",
                    credentials: "include",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        tab_id: tab_id
                    })
                }
            );

            const data = await res.json();

            if (data.error) {
                setError(data.error);
                return;
            }

            setEntries(data.message);
            setManagingTab(tab_id);

        } catch {
            setError("Something went wrong. Please try again.");
        }
    };

    const handleSave = async () => {

        if (managingTab === null) {return;}
        setError("");

        try {

            const res = await fetch(
                "http://localhost:5000/manage_entries",
                {
                    method: "POST",
                    credentials: "include",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        tab_id: managingTab,
                        groups: entries
                    })
                }
            );

            setManagingTab(null);
            setEntries([]);

        } catch {
            setError("Something went wrong. Please try again.");
        }
    };

    useEffect(() => {
        handleDisplayTabs();
    }, []);

    return (
        <Box sx={{ minHeight: "100vh", display: "flex", justifyContent: "center", alignItems: "center", padding: 2,}}>

            <Stack spacing={2}>
                {error &&
                <Alert severity="error">
                    {error}
                </Alert>}
                <Typography variant="h1">
                    Tabs
                </Typography>
                <Typography>
                    {message}
                </Typography>

                {tabs.map(tab => (
                    <Box key={tab.tab_id}>
                        <pre>{tab.tab}</pre>
                        <Fab
                            color="secondary"
                            onClick={() => handleGroupControl(tab.tab_id)}>
                            Manage Groups
                        </Fab>
                    </Box>
                ))}

                {message === "Your Tabs Will Appear Once Uploaded" &&
                    <Fab onClick={() => redirect("/upload")}>
                        Upload Your First Tab
                    </Fab>}
            </Stack>

            {managingTab !== null &&
            <Card
                sx={{ position: "fixed", top: "50%", left: "50%", transform: "translate(-50%, -50%)", width: 450, height: 600, padding: 3, display: "flex", flexDirection: "column"}}>
                <Typography
                    variant="body2"
                    sx={{ marginBottom: 2 }}>
                    Tab Groups
                </Typography>

                <Box sx={{ flexGrow: 1, overflowY: "auto"}}>
                    <FormGroup>
                        {entries.map((group, index) => (
                        <FormControlLabel
                            key={group.group_id}
                            label={group.group_name}
                            control={
                                <Checkbox
                                    checked={group.checked}
                                    onChange={(e) => {
                                    entries[index].checked = e.target.checked;
                                    setEntries([...entries]);
                                    }}/>
                        }/>))}
                    </FormGroup>
                </Box>

                <Box
                    sx={{ display: "flex", justifyContent: "space-between", marginTop: 2 }}>
                    <Fab
                        color="error"
                        onClick={() => {
                        setManagingTab(null);
                        setEntries([]);
                        }}>
                        Cancel
                    </Fab>

                    <Fab
                        color="success"
                        onClick={handleSave}>
                        Save
                    </Fab>
                </Box>

            </Card>}

            {tabs.length > 0 &&
            <Fab
                sx={{ position: "fixed", bottom: 20, left: 20}}
                onClick={() => redirect("/welcome")}>
                Back
            </Fab>}

        </Box>
    );
};

export default Tabs;