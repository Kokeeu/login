import { useAuth } from "../context/useAuth";
import { Link } from "react-router-dom";

export default function Navbar() {
  const { user, logout } = useAuth();
  const userMeta = user?.user_metadata || user?.data?.user_metadata || {};
  const displayName =
    userMeta.full_name || user?.email?.split("@")[0] || "Usuario";

  return (
    <nav className="flex items-center justify-between border-b border-gray-200 bg-white px-6 py-3 shadow-sm">
      <Link to="/" className="text-xl font-bold text-indigo-600">
        MiApp
      </Link>

      <div className="flex items-center gap-4">
        {user ? (
          <>
            <Link
              to="/dashboard"
              className="text-sm text-gray-700 hover:text-indigo-600"
            >
              Dashboard
            </Link>
            <Link
              to="/profile"
              className="text-sm text-gray-700 hover:text-indigo-600"
            >
              Perfil
            </Link>
            <span className="hidden text-sm text-gray-500 sm:inline">
              {displayName}
            </span>
            <button
              onClick={logout}
              className="rounded-lg border border-gray-300 px-3 py-1.5 text-sm text-gray-700 transition hover:bg-gray-50"
            >
              Cerrar sesión
            </button>
          </>
        ) : (
          <Link
            to="/login"
            className="rounded-lg bg-indigo-600 px-4 py-1.5 text-sm font-medium text-white transition hover:bg-indigo-700"
          >
            Iniciar sesión
          </Link>
        )}
      </div>
    </nav>
  );
}