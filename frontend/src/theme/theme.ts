import { createTheme } from "@mui/material/styles";

const globalTheme = createTheme({

    palette: {
        primary: {
            main: "#b86b2d",
        },
        secondary: {
            main: "#aec3fd",
        },
        error: {
            main: "#d32f2f",
        },
        background: {
            default: "#083988",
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

        MuiFab: {
            defaultProps: {
                variant: "extended",
                size: "medium",
            },
            styleOverrides: {
                root: {
                    textTransform: "none", // uncapitalise buttons
                    height: "50px",
                    width: "200px"
                },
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