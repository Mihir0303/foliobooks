import React, { createContext, useContext, useState, useEffect } from "react";
import toast from "react-hot-toast";
import { v4 as uuidv4 } from "uuid";

const AuthContext = createContext(null);

// ---------------------------------------------------------------------------
// DEMO / LOCAL AUTH — no backend required for login & register.
// Users are stored in localStorage so sessions persist across page refreshes.
// The cart still calls the backend (so cart data is saved to MongoDB by userId).
// ---------------------------------------------------------------------------

const USERS_KEY = "bookstore_demo_users";
const TOKEN_KEY = "bookstore_token";
const USER_KEY  = "bookstore_user";

// Pre-seeded demo account always available
const DEMO_USER = {
  userId: "demo-user-001",
  name: "Demo User",
  email: "demo@foliobooks.com",
  password: "demo123",
  avatar: "https://api.dicebear.com/7.x/initials/svg?seed=Demo%20User",
};

function getStoredUsers() {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    const users = raw ? JSON.parse(raw) : [];
    // Ensure demo account always exists
    if (!users.find((u) => u.email === DEMO_USER.email)) {
      users.push(DEMO_USER);
      localStorage.setItem(USERS_KEY, JSON.stringify(users));
    }
    return users;
  } catch {
    return [DEMO_USER];
  }
}

function makeToken(user) {
  // Simple base64 "token" for demo — not cryptographic, just enough to identify the user
  const payload = { userId: user.userId, email: user.email, name: user.name, exp: Date.now() + 7 * 24 * 60 * 60 * 1000 };
  return "demo." + btoa(JSON.stringify(payload));
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser  = localStorage.getItem(USER_KEY);
    const storedToken = localStorage.getItem(TOKEN_KEY);
    if (storedUser && storedToken) {
      try { setUser(JSON.parse(storedUser)); } catch {}
    }
    // Make sure demo user is seeded
    getStoredUsers();
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    const users = getStoredUsers();
    const found = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );
    if (!found) throw new Error("Invalid email or password");

    const token = makeToken(found);
    const userObj = { userId: found.userId, name: found.name, email: found.email, avatar: found.avatar };
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(USER_KEY, JSON.stringify(userObj));
    setUser(userObj);
    return userObj;
  };

  const register = async (name, email, password) => {
    const users = getStoredUsers();
    if (users.find((u) => u.email.toLowerCase() === email.toLowerCase()))
      throw new Error("Email already registered");

    const newUser = {
      userId: uuidv4(),
      name,
      email: email.toLowerCase(),
      password,
      avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(name)}`,
    };
    users.push(newUser);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));

    const token = makeToken(newUser);
    const userObj = { userId: newUser.userId, name, email: newUser.email, avatar: newUser.avatar };
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(USER_KEY, JSON.stringify(userObj));
    setUser(userObj);
    return userObj;
  };

  const logout = () => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    setUser(null);
    toast.success("Logged out successfully");
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, isLoggedIn: !!user }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
