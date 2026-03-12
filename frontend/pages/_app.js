import "../styles/globals.css";
import { AuthProvider, useAuth } from "../components/auth/AuthContext";
import { ToastProvider } from "../components/ui/ToastContext";
import Navbar from "../components/Layout/Navbar";
import { useEffect } from "react";
import { attachToken } from "../utils/api";

function AppInner({ Component, pageProps }) {
  const { token } = useAuth();

  useEffect(() => {
    attachToken(token);
  }, [token]);

  const noLayout = Component.noLayout;

  if (noLayout) {
    return <Component {...pageProps} />;
  }

  // Public pages get just the top navbar, dashboards use their own layout
  if (Component.publicPage) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
        <Navbar />
        <Component {...pageProps} />
      </div>
    );
  }

  return <Component {...pageProps} />;
}

export default function MyApp(props) {
  return (
    <ToastProvider>
      <AuthProvider>
        <AppInner {...props} />
      </AuthProvider>
    </ToastProvider>
  );
}

