import { useEffect, useState } from "react";
import netlifyIdentity from "netlify-identity-widget";
import { AuthContext } from "./authContext";

const IDENTITY_URL = import.meta.env.VITE_NETLIFY_IDENTITY_URL;

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(() => netlifyIdentity.currentUser());
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const handleLogin = (u) => {
      setUser(u);
      netlifyIdentity.close();
    };
    const handleLogout = () => setUser(null);
    const handleInit = (u) => {
      setUser(u);
      setReady(true);
    };

    netlifyIdentity.on("login", handleLogin);
    netlifyIdentity.on("logout", handleLogout);
    netlifyIdentity.on("init", handleInit);

    if (IDENTITY_URL) {
      netlifyIdentity.init({ APIUrl: IDENTITY_URL });
    } else {
      netlifyIdentity.init();
    }

    return () => {
      netlifyIdentity.off("login", handleLogin);
      netlifyIdentity.off("logout", handleLogout);
      netlifyIdentity.off("init", handleInit);
    };
  }, []);

  const value = {
    user,
    ready,
    login: (email, password) => netlifyIdentity.login(email, password, true),
    signup: (email, password, fullName) =>
      netlifyIdentity.signup(email, password, { full_name: fullName }, true),
    loginWithGitHub: () => netlifyIdentity.open("github"),
    logout: () => netlifyIdentity.logout(),
    getToken: async () => {
      const u = netlifyIdentity.currentUser();
      if (!u) return null;
      return u.token?.access_token ?? u.jwt?.() ?? null;
    },
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}