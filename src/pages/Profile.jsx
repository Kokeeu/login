import { useEffect, useState } from "react";
import { useAuth } from "../context/useAuth";

export default function Profile() {
  const { user, getToken } = useAuth();
  const [bio, setBio] = useState("");
  const [savedBio, setSavedBio] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const token = await getToken();
        if (!token) return;
        const res = await fetch("/api/profile", {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (res.ok) {
          const data = await res.json();
          setBio(data.bio || "");
          setSavedBio(data.bio || "");
        }
      } catch (err) {
        console.error(err);
      }
    })();
  }, [getToken]);

  const handleSave = async (e) => {
    e.preventDefault();
    setStatus("guardando...");
    try {
      const token = await getToken();
      const res = await fetch("/api/profile", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ bio }),
      });
      if (!res.ok) throw new Error("Error al guardar");
      const data = await res.json();
      setSavedBio(data.bio);
      setStatus("Guardado ✓");
      setTimeout(() => setStatus(""), 2000);
    } catch (err) {
      setStatus(err.message);
    }
  };

  return (
    <div className="mx-auto max-w-2xl px-6 py-10">
      <h1 className="mb-1 text-3xl font-bold text-gray-900">Mi perfil</h1>
      <p className="mb-6 text-gray-600">
        Editá tu bio. Se persiste en Netlify Blobs.
      </p>

      <form onSubmit={handleSave} className="space-y-4">
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Email
          </label>
          <input
            value={user?.email || ""}
            disabled
            className="w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-gray-500"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Bio
          </label>
          <textarea
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            rows={4}
            placeholder="Contanos algo sobre vos..."
            className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-indigo-500"
          />
        </div>

        <div className="flex items-center gap-3">
          <button
            type="submit"
            disabled={bio === savedBio}
            className="rounded-lg bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-700 disabled:opacity-50"
          >
            Guardar
          </button>
          {status && <span className="text-sm text-gray-500">{status}</span>}
        </div>
      </form>
    </div>
  );
}