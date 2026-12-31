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
import LoginPage from "../../features/auth/pages/LoginPage";
import ProtectedRoute from "./components/ProtectedRoute";
import PublicRoute from "./components/PublicRoute";

function AppRouter() {
  return (

      
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={<Navigate to="/login" replace />}
        />

        <Route element={<PublicRoute />}>
          <Route
            path="/login"
            element={<LoginPage />}
          />
        </Route>

        <Route element={<ProtectedRoute />}>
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
