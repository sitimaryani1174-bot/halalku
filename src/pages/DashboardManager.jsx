import { useEffect, useState } from "react";
import { signOut } from "firebase/auth";
import { collection, getDocs } from "firebase/firestore";
import { auth, db } from "../firebase/firebase";

function DashboardManager() {
  const [menu, setMenu] = useState("dashboard");

  const [users, setUsers] = useState([]);
  const [totalPendamping, setTotalPendamping] = useState(0);

  const handleLogout = async () => {
    await signOut(auth);
    window.location.href = "/";
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      const snapshot = await getDocs(collection(db, "users"));

      const data = [];

      snapshot.forEach((doc) => {
        data.push({
          id: doc.id,
          ...doc.data(),
        });
      });

      setUsers(data);

      const pendampingCount = data.filter(
        (u) => u.role === "pendamping"
      ).length;

      setTotalPendamping(pendampingCount);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-100">

      {/* SIDEBAR */}
      <div className="w-64 bg-green-700 text-white">

        <div className="p-5 border-b border-green-600">
          <h1 className="text-2xl font-bold">
            HALALKU
          </h1>

          <p className="text-sm text-green-100">
            by ZZONIX Cipta Solusi
          </p>
        </div>

        <nav className="p-4 space-y-2">

          <button
            onClick={() => setMenu("dashboard")}
            className="w-full text-left p-3 rounded hover:bg-green-600"
          >
            🏠 Dashboard
          </button>

          <button
            onClick={() => setMenu("pendamping")}
            className="w-full text-left p-3 rounded hover:bg-green-600"
          >
            👥 Pendamping
          </button>

          <button
            onClick={() => setMenu("usaha")}
            className="w-full text-left p-3 rounded hover:bg-green-600"
          >
            🏪 Pelaku Usaha
          </button>

          <button
            onClick={() => setMenu("sinkron")}
            className="w-full text-left p-3 rounded hover:bg-green-600"
          >
            🔄 Sinkronisasi Drive
          </button>

          <button
            onClick={handleLogout}
            className="w-full text-left p-3 rounded hover:bg-red-600"
          >
            🚪 Logout
          </button>

        </nav>
      </div>

      {/* CONTENT */}
      <div className="flex-1 p-8">

        {/* DASHBOARD */}
        {menu === "dashboard" && (
          <>
            <h2 className="text-3xl font-bold mb-6">
              Dashboard Manager
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

              <div className="bg-white rounded-xl shadow p-6">
                <h3 className="text-gray-500">
                  Total Pendamping
                </h3>

                <h1 className="text-4xl font-bold mt-2">
                  {totalPendamping}
                </h1>
              </div>

              <div className="bg-white rounded-xl shadow p-6">
                <h3 className="text-gray-500">
                  Total Pelaku Usaha
                </h3>

                <h1 className="text-4xl font-bold mt-2">
                  0
                </h1>
              </div>

              <div className="bg-white rounded-xl shadow p-6">
                <h3 className="text-gray-500">
                  Sertifikat Terbit
                </h3>

                <h1 className="text-4xl font-bold mt-2">
                  0
                </h1>
              </div>

            </div>
          </>
        )}

        {/* PENDAMPING */}
        {menu === "pendamping" && (
          <>
            <h2 className="text-3xl font-bold mb-6">
              Data Pendamping
            </h2>

            <div className="bg-white rounded-xl shadow overflow-hidden">

              <table className="w-full">

                <thead className="bg-green-700 text-white">
                  <tr>
                    <th className="p-3 text-left">
                      Nama
                    </th>

                    <th className="p-3 text-left">
                      Email
                    </th>

                    <th className="p-3 text-left">
                      Role
                    </th>

                    <th className="p-3 text-left">
                      Status
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {users.map((user) => (
                    <tr
                      key={user.id}
                      className="border-b"
                    >
                      <td className="p-3">
                        {user.nama}
                      </td>

                      <td className="p-3">
                        {user.email}
                      </td>

                      <td className="p-3">
                        {user.role}
                      </td>

                      <td className="p-3">
                        {user.status}
                      </td>
                    </tr>
                  ))}
                </tbody>

              </table>

            </div>
          </>
        )}

        {/* USAHA */}
        {menu === "usaha" && (
          <>
            <h2 className="text-3xl font-bold mb-6">
              Data Pelaku Usaha
            </h2>

            <div className="bg-white p-6 rounded-xl shadow">
              Fitur akan dibuat setelah sinkronisasi Google Drive.
            </div>
          </>
        )}

        {/* SINKRON */}
        {menu === "sinkron" && (
          <>
            <h2 className="text-3xl font-bold mb-6">
              Sinkronisasi Google Drive
            </h2>

            <div className="bg-white p-6 rounded-xl shadow">

              <p className="mb-4">
                Folder utama:
              </p>

              <div className="bg-gray-100 p-3 rounded">
                SH TERBIT PENDAMPING
              </div>

              <button
                className="mt-5 bg-green-700 text-white px-5 py-3 rounded"
              >
                Sinkronisasi Sekarang
              </button>

            </div>
          </>
        )}

      </div>

    </div>
  );
}

export default DashboardManager;