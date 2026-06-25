import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "../firebase/firebase";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const userCredential =
        await signInWithEmailAndPassword(
          auth,
          email,
          password
        );

      const user = userCredential.user;

      const docRef = doc(db, "users", user.uid);
      const docSnap = await getDoc(docRef);

      if (!docSnap.exists()) {
        alert("Data user tidak ditemukan");
        return;
      }

      const data = docSnap.data();

      if (data.role === "manager") {
        window.location.href = "/manager";
      } else {
        window.location.href = "/pendamping";
      }

    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="min-h-screen bg-green-700 flex items-center justify-center">
      <div className="bg-white p-8 rounded-xl shadow-lg w-96">

        <h1 className="text-4xl font-bold text-center text-green-700">
          HALALKU
        </h1>

        <p className="text-center text-gray-500 mb-8">
          by ZZONIX Cipta Solusi
        </p>

        <input
          type="email"
          placeholder="Email"
          className="w-full border p-3 rounded mb-4"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border p-3 rounded mb-5"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleLogin}
          className="w-full bg-green-700 text-white p-3 rounded"
        >
          LOGIN
        </button>

      </div>
    </div>
  );
}

export default Login;