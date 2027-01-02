import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  IconButton,
  Avatar,
  Button
} from "@mui/material";

import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";

function Header() {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const handleLogout = () => {

    logout();

    navigate("/login", { replace: true });

  };
  return (
    <AppBar
      position="fixed"
      elevation={1}
      sx={{
        zIndex: (theme) => theme.zIndex.drawer + 1,
        backgroundColor: "#ffffff",
        color: "#172554",
      }}
    >
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: "bold" }}>
          Dynamic Form Builder
        </Typography>

        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Typography variant="body2">Admin</Typography>

          <IconButton>
            <Avatar sx={{ bgcolor: "#2563eb" }}>
              <AccountCircleIcon />
            </Avatar>
          </IconButton>
          <Button color="error" onClick={handleLogout}>

            Logout

          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Header;