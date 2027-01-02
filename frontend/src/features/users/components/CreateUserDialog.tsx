import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Stack,
  Typography,
} from "@mui/material";

import { useEffect, useState } from "react";
import type { CreateUserRequest, UpdateUserRequest, User, } from "../types/user.types";
import { USER_MESSAGES } from "../../../constants/messages";

interface CreateUserDialogProps {
  open: boolean;
  onClose: () => void;
  mode: "create" | "edit";
  user: User | null;
  onCreate: (request: CreateUserRequest) => Promise<unknown>;
  onUpdate: (
    userId: number,
    request: UpdateUserRequest
  ) => Promise<unknown>;
}

const CreateUserDialog = ({
  open,
  onClose,
  mode,
  user,
  onCreate,
  onUpdate,
}: CreateUserDialogProps) => {

  const [formData, setFormData] = useState<CreateUserRequest>({
    name: user?.name ?? "",
    email: user?.email ?? "",
    password: "",
    role: user?.role ?? "",
  });
  useEffect(() => {
    if (mode === "edit" && user) {
      setFormData({
        name: user.name,
        email: user.email,
        password: "",
        role: user.role,
      });
    } else {
      setFormData({
        name: "",
        email: "",
        password: "",
        role: "",
      });
    }

    setError(null);
  }, [mode, user, open]);


  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Form validation
  const validateForm = (): boolean => {

    if (!formData.name.trim()) {
      setError("Name is required");
      return false;
    }

    if (!formData.email.trim()) {
      setError("Email is required");
      return false;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setError("Please enter a valid email");
      return false;
    }

    if (mode === "create" && !formData.password.trim()) {
      setError("Password is required");
      return false;
    }

    if (!formData.role.trim()) {
      setError("Role is required");
      return false;
    }

    return true;

  };

  // Handle input changes
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {

    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError(null);

  };

  // Handle form submission
  const handleSubmit = async () => {
    if (!validateForm()) {
      return;
    }

    try {
      setLoading(true);
      setError(null);

      if (mode === "create") {
        await onCreate(formData);
      } else {
        if (!user) {
          throw new Error("User not found");
        }

        const updateRequest: UpdateUserRequest = {
          name: formData.name,
          email: formData.email,
          role: formData.role,
        };

        await onUpdate(user.id, updateRequest);
      }

      setFormData({
        name: "",
        email: "",
        password: "",
        role: "",
      });

      onClose();

    } catch (err) {
      setError(
        mode === "create"
          ? "Failed to create user. Please try again."
          : "Failed to update user. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">

      <DialogTitle>
        {mode === "create" ? USER_MESSAGES.DIALOG_TITLE : USER_MESSAGES.DIALOG_TITLE_EDIT}
      </DialogTitle>

      <DialogContent>

        {error && (
          <Typography color="error" sx={{ mb: 2 }}>
            {error}
          </Typography>
        )}

        <Stack spacing={2} sx={{ mt: 2 }}>

          <TextField
            label={USER_MESSAGES.NAME_LABEL}
            name="name"
            value={formData.name}
            onChange={handleChange}
            fullWidth
            required
          />

          <TextField
            label={USER_MESSAGES.EMAIL_LABEL}
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            fullWidth
            required
          />

          {mode === "create" && (
            <TextField
              label={USER_MESSAGES.PASSWORD_LABEL}
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              fullWidth
              required
            />
          )}

          <TextField
            label={USER_MESSAGES.ROLE_LABEL}
            name="role"
            value={formData.role}
            onChange={handleChange}
            fullWidth
            required
          />

        </Stack>

      </DialogContent>

      <DialogActions sx={{ p: 2 }}>

        <Button
          onClick={onClose}
          color="inherit"
          disabled={loading}
        >
          Cancel
        </Button>

        <Button
          onClick={handleSubmit}
          variant="contained"
          disabled={loading}
        >
          {loading
            ? mode === "create" ? "Creating..." : "Updating..."
            : mode === "create" ? "Create User" : "Update User"}
        </Button>

      </DialogActions>

    </Dialog>

  );
};

export default CreateUserDialog;