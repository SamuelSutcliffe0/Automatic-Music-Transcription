import { createTheme } from "@mui/material/styles";

const globalTheme = createTheme({

    palette: {
        primary: {
            main: "#08263f",
        },
        secondary: {
            main: "#78afcf",
        },
        error: {
            main: "#d32f2f",
        },
        background: {
            default: "#f5f7fa",
        },
    },

    typography: {
        fontFamily: "Roboto, Arial, sans-serif",

        h1: {
            fontSize: "2rem",
            fontWeight: 700,
        },
    },

    shape: {
        borderRadius: 10,
    },

    components: {

        MuiButton: {
            defaultProps: {
                variant: "outlined",
                fullWidth: true,
            },

            styleOverrides: {
                root: {
                    textTransform: "none", // uncapitalise buttons
                    borderRadius: 10,
                    height: "50px",
                },
            },
        },

        MuiTextField: {
            defaultProps: {
                variant: "outlined",
                size: "medium",
                fullWidth: true,
            },
        },

        MuiOutlinedInput: {
            styleOverrides: {
                root: {
                    borderRadius: 10,
                    height: "50px",
                },
            },
        },

        MuiCard: {
            styleOverrides: {
                root: {
                    padding: "30px",
                    maxWidth: "450px",
                    width: "100%",
                },
            },
        },

    },

});

export default globalTheme;