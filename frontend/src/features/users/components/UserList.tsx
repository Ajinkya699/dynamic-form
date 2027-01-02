import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  CircularProgress,
  Typography,
} from "@mui/material";

import type { User } from "../types/user.types";
import { USER_MESSAGES, GENERAL } from "../../../constants/messages";
import Edit from "@mui/icons-material/Edit";
import Button from "@mui/material/Button";
import Delete from "@mui/icons-material/Delete";


interface UserListProps {
  users: User[];
  loading: boolean;
  error: string | null;
  onEdit: (user: User) => void;
  onDelete: (userId: number) => void;
}

function UserList({ users, loading, error, onEdit, onDelete }: UserListProps) {
  if (loading) {
    return <CircularProgress />;
  }

  if (error) {
    return <Typography color="error">{error}</Typography>;
  }

  if (users.length === 0) {
    return <Typography>No users found.</Typography>;
  }

  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>{USER_MESSAGES.ID}</TableCell>
            <TableCell>{USER_MESSAGES.NAME_LABEL}</TableCell>
            <TableCell>{USER_MESSAGES.EMAIL_LABEL}</TableCell>
            <TableCell>{USER_MESSAGES.ROLE_LABEL}</TableCell>
            <TableCell>{USER_MESSAGES.CREATEDAT}</TableCell>
            <TableCell>{USER_MESSAGES.ACTIONS}</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {users.map((user) => (
            <TableRow key={user.id}>
              <TableCell>{user.id}</TableCell>
              <TableCell>{user.name}</TableCell>
              <TableCell>{user.email}</TableCell>
              <TableCell>{user.role}</TableCell>
              <TableCell>{user.createdAt}</TableCell>
              <TableCell>
                <Button
                  variant="outlined"
                  size="small"
                  startIcon={<Edit />}
                  onClick={() => onEdit(user)}
                >
                  {GENERAL.EDIT}
                </Button>

                <Button
                  variant="outlined"
                  color="error"
                  size="small"
                  startIcon={<Delete />}
                  onClick={() => onDelete(user.id)}
                >
                  {GENERAL.DELETE}
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>

  );
}

export default UserList;