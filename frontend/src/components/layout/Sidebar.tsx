

import {
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Typography,
  Box,
} from "@mui/material";

import { MENU_ITEMS } from "../../constants/menuConfig";

import { useNavigate, useLocation } from "react-router-dom";




function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: 250,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: 250,
          boxSizing: "border-box",
          backgroundColor: "#172554",
          color: "#ffffff",
          borderRight: "none",
        },
      }}
    >
      <Toolbar>
        <Typography
            variant="h6"
                    sx={{ fontWeight: "bold" }}
                                                >
                            Dynamic Forms
        </Typography>
      </Toolbar>

        <Box sx={{ overflow: "auto", mt: 2 }}>

    <List>

      {MENU_ITEMS.map((item) => {

        const Icon = item.icon;

        return (

          <ListItemButton

            key={item.code}

            selected={location.pathname === item.path}

            onClick={() => navigate(item.path)}

            sx={{

              mx: 1,

              borderRadius: 2,

              "&.Mui-selected": {

                backgroundColor: "#2563eb",

              },

            }}

          >

            <ListItemIcon sx={{ color: "#ffffff", minWidth: 40 }}>

              <Icon />

            </ListItemIcon>

            <ListItemText primary={item.label} />

          </ListItemButton>

        );

      })}

    </List>

  </Box>
    </Drawer>
  );
}

export default Sidebar;