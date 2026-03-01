import React, { useState, useEffect } from "react";
import { FcGoogle } from "react-icons/fc";
import { auth, provider } from "../firebase";
import { signInWithPopup, signOut, onAuthStateChanged } from "firebase/auth";

function Login() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleGoogleLogin = async () => {
    try {
      setLoading(true);
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
  };

  return (
    <div className="min-h-[90vh] flex justify-center items-center bg-gradient-to-br from-gray-900 via-black to-gray-800">

      <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-10 w-[400px] text-center text-white transition-all duration-500 hover:scale-105">

        {user ? (
          <div className="animate-fadeIn">
            <img
              src={user.photoURL}
              alt="profile"
              className="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-white shadow-lg transition hover:scale-110"
            />

            <h2 className="text-2xl font-bold mb-2">
              Welcome {user.displayName} 👋
            </h2>

            <p className="text-gray-300 mb-6">{user.email}</p>

            <button
              onClick={handleLogout}
              className="w-full py-3 rounded-xl bg-red-500 hover:bg-red-600 transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg"
            >
              Logout
            </button>
          </div>
        ) : (
          <>
            <h2 className="text-3xl font-bold mb-3">Welcome 🚀</h2>
            <p className="text-gray-300 mb-8">
              Sign in with Google to continue
            </p>

            <button
              onClick={handleGoogleLogin}
              disabled={loading}
              className="w-full flex items-center justify-center gap-3 bg-white text-black py-3 rounded-xl font-semibold shadow-lg transition-all duration-300 hover:scale-105 active:scale-95 disabled:opacity-50"
            >
              <FcGoogle size={22} />
              {loading ? "Signing in..." : "Continue with Google"}
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default Login;