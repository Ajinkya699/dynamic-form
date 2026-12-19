import {
Dialog,
DialogTitle,
DialogContent,
DialogActions,
TextField,
Button,
Stack,
} from "@mui/material";

import { useState } from "react";
import type { CreateUserRequest } from "../types/user.types";
import { USER_MESSAGES } from "../../../constants/messages";


interface CreateUserDialogProps {
open: boolean;
onClose: () => void;
onSubmit: (request: CreateUserRequest) => Promise<unknown>;
}

const CreateUserDialog = ({
open,
onClose,
onSubmit,
}: CreateUserDialogProps) => {
const [formData, setFormData] = useState<CreateUserRequest>({
name: "",
email: "",
password: "",
role: "",
});

const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
const { name, value } = event.target;

setFormData((previous) => ({
  ...previous,
  [name]: value,
}));

};

const handleSubmit = async () => {
await onSubmit(formData);

setFormData({
  name: "",
  email: "",
  password: "",
  role: "",
});

onClose();

};

return (
<Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
<DialogTitle>Create User</DialogTitle>

  <DialogContent>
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

      <TextField
        label={USER_MESSAGES.PASSWORD_LABEL}
        name="password"
        type="password"
        value={formData.password}
        onChange={handleChange}
        fullWidth
        required
      />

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
    <Button onClick={onClose} color="inherit">
      Cancel
    </Button>

    <Button onClick={handleSubmit} variant="contained">
      Create User
    </Button>
  </DialogActions>
</Dialog>

);
};

export default CreateUserDialog;