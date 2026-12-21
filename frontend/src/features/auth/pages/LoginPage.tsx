import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { GENERAL } from "../../../constants/messages";
import { USER_MESSAGES } from "../../../constants/messages";


import {
    Box,
    Button,
    TextField,
    Typography,
    Paper,
    Alert,
    CircularProgress,
} from "@mui/material";

import { useAuth } from "../../../contexts/AuthContext";


const LoginPage = () => {

    const navigate = useNavigate();

    const { login } = useAuth();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        setError("");
        setLoading(true);

        try {
            await login({
                email,
                password,
            });

            navigate("/dashboard");

        } catch (err) {
            setError("Invalid email or password.");

        } finally {
            setLoading(false);
        }
    };
    return (
        <Box
            sx={{
                minHeight: "100vh",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                backgroundColor: "#f5f5f5",
            }}
        >
            <Paper
                elevation={3}
                sx={{
                    padding: 4,
                    width: 400,
                    borderRadius: 3,
                }}
            >
                <Typography
                    variant="h5"
                    sx={{
                        fontWeight: "bold",
                        textAlign: "center",
                        mb: 3,
                    }}
                >
                    {GENERAL.DYNAMIC}
                </Typography>

                <Typography variant="h6" sx={{ mb: 2 }}>
                    {GENERAL.LOGIN}
                </Typography>

                <Box
                    component="form"
                    onSubmit={handleSubmit}
                >
                    <TextField
                        fullWidth
                        label={USER_MESSAGES.EMAIL_LABEL}
                        type="email"
                        margin="normal"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        required
                    />

                    <TextField
                        fullWidth
                        label={USER_MESSAGES.PASSWORD_LABEL}
                        type="password"
                        margin="normal"
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        required
                    />
                    {error && (
                        <Alert severity="error" sx={{ mt: 2 }}>
                            {error}
                        </Alert>
                    )}
                    <Button
                        fullWidth
                        type="submit"
                        variant="contained"
                        sx={{ mt: 3 }}
                        disabled={loading}
                    >
                        {loading ? <CircularProgress size={24} color="inherit" /> : (GENERAL.LOGIN)}
                        
                    </Button>
                </Box>

            </Paper>
        </Box>
    );


};

export default LoginPage;