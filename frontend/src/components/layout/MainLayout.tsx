import { Box } from "@mui/material";
import { Outlet } from "react-router-dom";

import Header from "./Header";
import Sidebar from "./Sidebar";

function MainLayout() {
return (
<Box sx={{ display: "flex", minHeight: "100vh" }}>
  <Box sx={{ flexGrow: 1, display: "flex", flexDirection: "column" }}>
    <Header />
    <Sidebar />
    <Box
      component="main"
      sx={{
        flexGrow: 1,
        padding: 3,
        backgroundColor: "#f5f6fa",
      }}
    >
      <Outlet />
    </Box>
  </Box>
</Box>

);
}

export default MainLayout;