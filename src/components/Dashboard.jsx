import { useAuth } from "../context/useAuth";

export default function Dashboard() {
  const { user } = useAuth();
  const meta = user?.user_metadata || user?.data?.user_metadata || {};
  const roles =
    user?.app_metadata?.roles || user?.data?.app_metadata?.roles || [];

  return (
    <div className="mx-auto max-w-4xl px-6 py-10">
      <h1 className="mb-2 text-3xl font-bold text-gray-900">Dashboard</h1>
      <p className="mb-8 text-gray-600">
        Bienvenido, {meta.full_name || user?.email} 👋
      </p>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <h2 className="mb-1 text-sm uppercase text-gray-500">Email</h2>
          <p className="text-gray-900">{user?.email}</p>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <h2 className="mb-1 text-sm uppercase text-gray-500">ID</h2>
          <p className="truncate font-mono text-xs text-gray-700">
            {user?.id || user?.sub}
          </p>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <h2 className="mb-1 text-sm uppercase text-gray-500">Roles</h2>
          <p className="text-gray-900">
            {roles.length ? roles.join(", ") : "user"}
          </p>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <h2 className="mb-1 text-sm uppercase text-gray-500">Proveedor</h2>
          <p className="text-gray-900">
            {meta.provider || "email"}
          </p>
        </div>
      </div>
    </div>
  );
}