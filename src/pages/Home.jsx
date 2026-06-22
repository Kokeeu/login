import { Link } from "react-router-dom";
import { useAuth } from "../context/useAuth";

export default function Home() {
  const { user } = useAuth();

  return (
    <div className="mx-auto max-w-3xl px-6 py-16 text-center">
      <h1 className="mb-4 text-5xl font-extrabold tracking-tight text-gray-900">
        Bienvenido a <span className="text-indigo-600">MiApp</span>
      </h1>
      <p className="mb-8 text-lg text-gray-600">
        Demo de autenticación con Netlify Identity.
        <br />
        Email/password + GitHub OAuth, React + Vite + Tailwind.
      </p>

      <div className="flex justify-center gap-3">
        {user ? (
          <Link
            to="/dashboard"
            className="rounded-lg bg-indigo-600 px-5 py-2.5 font-medium text-white hover:bg-indigo-700"
          >
            Ir al dashboard
          </Link>
        ) : (
          <>
            <Link
              to="/login"
              className="rounded-lg bg-indigo-600 px-5 py-2.5 font-medium text-white hover:bg-indigo-700"
            >
              Iniciar sesión
            </Link>
            <Link
              to="/login"
              className="rounded-lg border border-gray-300 px-5 py-2.5 font-medium text-gray-700 hover:bg-gray-50"
            >
              Crear cuenta
            </Link>
          </>
        )}
      </div>
    </div>
  );
}