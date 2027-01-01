

import { Box } from "@mui/system";
import Button from "@mui/material/Button";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import People from "@mui/icons-material/People";
import Add from "@mui/icons-material/Add";
import { USER_MESSAGES } from "../../../constants/messages";

import { useUsers } from "../hooks/useUsers";
import UserList from "../components/UserList";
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
                <UserList
                    users={users}
                    loading={loading}
                    error={error}
                />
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