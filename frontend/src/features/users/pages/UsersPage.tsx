

import { Box } from "@mui/system";
import Button from "@mui/material/Button";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import Add from "@mui/icons-material/Add";
import { USER_MESSAGES ,GENERAL} from "../../../constants/messages";
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
} from "@mui/material";

import { useUsers } from "../hooks/useUsers";
import UserList from "../components/UserList";
import { useState } from "react";
import CreateUserDialog from "../components/CreateUserDialog";
import type { User } from "../types/user.types";

const UsersPage = () => {

    const [dialogOpen, setDialogOpen] = useState(false);
    const { users, loading, error, addUser, editUser, removeUser } = useUsers();

    const [selectedUser, setSelectedUser] = useState<User | null>(null);
    const [deleteUserId, setDeleteUserId] = useState<number | null>(null);
    const handleEdit = (user: User) => {
        setSelectedUser(user);
        setDialogOpen(true);
    };
    const handleDelete = (userId: number) => {
        setDeleteUserId(userId);
    };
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
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                />
            </Paper>
            <CreateUserDialog
                open={dialogOpen}
                onClose={() => {
                    setDialogOpen(false);
                    setSelectedUser(null);
                }}
                mode={selectedUser ? "edit" : "create"}
                user={selectedUser}
                onCreate={addUser}
                onUpdate={editUser}
            />

            <Dialog
                open={deleteUserId !== null}
                onClose={() => setDeleteUserId(null)}
            >
                <DialogTitle>Confirm Delete</DialogTitle>

                <DialogContent>
                    {GENERAL.DELETE_CONFIRM}
                </DialogContent>

                <DialogActions>
                    <Button
                        onClick={() => setDeleteUserId(null)}
                        color="inherit"
                    >
                        {GENERAL.CANCEL}
                    </Button>

                    <Button
                        color="error"
                        variant="contained"
                        onClick={async () => {
                            if (deleteUserId !== null) {
                                await removeUser(deleteUserId);
                                setDeleteUserId(null);
                            }
                        }}
                    >
                        {GENERAL.DELETE}
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>

    );
};

export default UsersPage;