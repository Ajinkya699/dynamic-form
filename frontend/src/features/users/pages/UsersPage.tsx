

import { Box } from "@mui/system";
import Button from "@mui/material/Button";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import People from "@mui/icons-material/People";
import Add from "@mui/icons-material/Add";
import { USER_MESSAGES } from "../../../constants/messages";

import { useUsers } from "../hooks/useUsers";

import { useState } from "react";
import CreateUserDialog from "../components/CreateUserDialog";

const UsersPage = () => {

    const [dialogOpen, setDialogOpen] = useState(false);
    const { users, loading, error, addUser } = useUsers();
    return (
        <Box>
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    mb: 3,
                }}
            >
                <Box>
                    <Typography
                        variant="h4"
                        sx={{ fontWeight: "bold" }}
                    >
                        User Management
                    </Typography>

                    <Typography color="text.secondary">
                        {USER_MESSAGES.PAGE_DESCRIPTION}
                    </Typography>
                </Box>

                <Button
                    variant="contained"
                    startIcon={<Add />}
                    onClick={() => setDialogOpen(true)}
                >
                    Add User
                </Button>
            </Box>

            <Paper elevation={2} sx={{ p: 3 }}>
                {loading && <Typography>Loading users...</Typography>}

                {error && (
                    <Typography color="error">
                        {error}
                    </Typography>
                )}

                {!loading && users.length === 0 && (
                    <Box
                        sx={{
                            textAlign: "center",
                            py: 5,
                        }}
                    >

                        <People
                            sx={{ fontSize: 50, color: "text.secondary" }}
                        />

                        <Typography
                            variant="h6"
                            sx={{ mt: 2 }}
                        >
                            {USER_MESSAGES.EMPTY_STATE}
                        </Typography>

                        <Typography color="text.secondary">
                            {USER_MESSAGES.EMPTY_STATE_DESCRIPTION}
                        </Typography>
                    </Box>
                )}
            </Paper>
            <CreateUserDialog
                open={dialogOpen}
                onClose={() => setDialogOpen(false)}
                onSubmit={addUser}
            />
        </Box>

    );
};

export default UsersPage;