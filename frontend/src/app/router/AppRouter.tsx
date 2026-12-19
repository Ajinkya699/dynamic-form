import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import MainLayout from "../../components/layout/MainLayout";
import { MENU_ITEMS } from "../../constants/menuConfig";
import DashboardPage from "../../features/dashboard/pages/DashboardPage";
import UsersPage from "../../features/users/pages/UsersPage";

function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={<Navigate to="/login" replace />}
        />

        <Route
          path="/login"
          element={<div>Login Page</div>}
        />

        <Route element={<MainLayout />}>
          {MENU_ITEMS.map((item) => (
            <Route
              key={item.code}
              path={item.path}
              element={
                item.code === "DASHBOARD" ? (
                  <DashboardPage />
                ) : item.code === "USER_MANAGEMENT" ? (
                  <UsersPage />
                ) : (
                  <div>{item.label} Page</div>
                )
              }
            />
          ))}
        </Route>

        <Route
          path="*"
          element={<div>404 - Page Not Found</div>}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRouter;
