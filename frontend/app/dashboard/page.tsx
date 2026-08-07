"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

import { useAuth } from "@/context/AuthContext";

export default function DashboardPage() {
  const router = useRouter();
  const { user, loading, logout } = useAuth();

  useEffect(() => {
    if (!loading && !user) {
      router.replace("/login");
    }
  }, [loading, router, user]);

  function handleLogout() {
    logout();
    router.replace("/login");
  }

  if (loading || !user) {
    return <main className="dashboard-page"><p>Loading...</p></main>;
  }

  return (
    <main className="dashboard-page">
      <section className="dashboard-content">
        <p className="eyebrow">Dashboard</p>
        <h1 className="dashboard-title">Welcome, {user.firstName}</h1>
        <p className="auth-intro">Your StudyPath dashboard is ready.</p>
        <button className="button button-secondary dashboard-logout" type="button" onClick={handleLogout}>
          Logout
        </button>
      </section>
    </main>
  );
}