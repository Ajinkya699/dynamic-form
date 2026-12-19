import {
  Dashboard,
  People,
  Description,
  Assignment,
  AdminPanelSettings,
} from "@mui/icons-material";

export const MENU_ITEMS = [
  {
    code: "DASHBOARD",
    label: "Dashboard",
    path: "/dashboard",
    icon: Dashboard,
  },
  {
    code: "USER_MANAGEMENT",
    label: "Users",
    path: "/users",
    icon: People,
  },
  {
    code: "FORM_MANAGEMENT",
    label: "Forms",
    path: "/forms",
    icon: Description,
  },
  {
    code: "SUBMISSION_MANAGEMENT",
    label: "Submissions",
    path: "/submissions",
    icon: Assignment,
  },
  {
    code: "ROLE_MANAGEMENT",
    label: "Roles",
    path: "/roles",
    icon: AdminPanelSettings,
  },
];