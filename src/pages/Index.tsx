import { Link } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

export default function Index() {
  const { isAuth, user, isAdmin, logout } = useAuth();

  return (
    <div className="p-6">
      <nav className="flex justify-between items-center border-b pb-4">
        <h1 className="font-bold text-xl">IT Club</h1>

        <div className="space-x-4">
          {!isAuth && (
            <Link to="/login" className="text-blue-500">
              Login
            </Link>
          )}

          {isAuth && (
            <>
              <span className="font-medium">{user?.username}</span>

              {isAdmin && (
                <Link to="/dashboard" className="text-blue-500">
                  Dashboard
                </Link>
              )}

              <button
                onClick={logout}
                className="text-red-500 ml-2"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </nav>

      <main className="mt-10">
        <h2 className="text-2xl font-semibold">
          Welcome to IT Club Platform
        </h2>

        {!isAuth && (
          <p className="mt-2 text-gray-600">
            Please login to access your account.
          </p>
        )}

        {isAuth && (
          <p className="mt-2 text-gray-600">
            You are logged in as <b>{user?.username}</b>
          </p>
        )}
      </main>
    </div>
  );
}
