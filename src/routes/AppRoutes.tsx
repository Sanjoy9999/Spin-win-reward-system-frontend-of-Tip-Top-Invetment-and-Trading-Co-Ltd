import { Navigate, Route, Routes } from "react-router-dom";

import { useAppSelector } from "../app/hooks";
import { ProtectedRoute } from "./ProtectedRoute";
import { ClaimFormPage } from "../screens/ClaimFormPage";
import { GiftSelectionPage } from "../screens/GiftSelectionPage";
import { LoginPage } from "../screens/LoginPage";
import { ThankYouPage } from "../screens/ThankYouPage";
import { WheelPage } from "../screens/WheelPage";

export function AppRoutes() {
  const isAuthenticated = useAppSelector((s) => s.auth.isAuthenticated);

  return (
    <Routes>
      <Route
        path="/"
        element={
          <Navigate to={isAuthenticated ? "/wheel" : "/login"} replace />
        }
      />

      <Route path="/login" element={<LoginPage />} />

      <Route
        path="/wheel"
        element={
          <ProtectedRoute>
            <WheelPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/gifts"
        element={
          <ProtectedRoute>
            <GiftSelectionPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/claim"
        element={
          <ProtectedRoute>
            <ClaimFormPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/thank-you"
        element={
          <ProtectedRoute>
            <ThankYouPage />
          </ProtectedRoute>
        }
      />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
