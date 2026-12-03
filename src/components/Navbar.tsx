"use client";

import Link from "next/link";
import { useState } from "react";
import {
  BarChart3,
  BookOpen,
  Calculator,
  Cloud,
  Database,
  LogIn,
  LogOut,
  PlayCircle,
  Settings,
  Menu,
  X,
} from "lucide-react";

export type AppTab =
  | "dashboard"
  | "cat"
  | "practice"
  | "notes"
  | "calculator"
  | "admin";

interface NavbarProps {
  activeTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
  userEmail: string | null;
  dataSource: "supabase" | "local";
  supabaseReady: boolean;
  onSignOut: () => void;
}

export function Navbar({
  activeTab,
  onSelectTab,
  userEmail,
  dataSource,
  supabaseReady,
  onSignOut,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: { id: AppTab; label: string; icon: React.ReactNode }[] = [
    { id: "dashboard", label: "Ringkasan", icon: <BarChart3 className="w-4 h-4" /> },
    { id: "cat", label: "Simulasi CAT", icon: <PlayCircle className="w-4 h-4" /> },
    { id: "practice", label: "Latihan Per Bab", icon: <Database className="w-4 h-4" /> },
    { id: "notes", label: "Materi BPS", icon: <BookOpen className="w-4 h-4" /> },
    { id: "calculator", label: "Hitung SKD+SKB", icon: <Calculator className="w-4 h-4" /> },
    { id: "admin", label: "Kelola Soal", icon: <Settings className="w-4 h-4" /> },
  ];

  const handleClick = (id: AppTab) => {
    onSelectTab(id);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex h-16 items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => handleClick("dashboard")}
            className="flex items-center gap-2.5 text-left"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-sky-900 text-white font-bold text-sm shadow-sm">
              BPS
            </div>
            <div>
              <div className="text-sm font-bold text-slate-900 leading-tight">
                SKB Statistisi 2026
              </div>
              <div className="text-[11px] text-slate-500">
                Bank Soal &amp; Simulasi CAT BKN
              </div>
            </div>
          </button>

          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleClick(item.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition ${
                    active
                      ? "bg-sky-50 text-sky-900 ring-1 ring-sky-200"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  {item.icon}
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="hidden sm:flex items-center gap-2">
            <span
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${
                dataSource === "supabase"
                  ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200"
                  : "bg-slate-100 text-slate-600 ring-1 ring-slate-200"
              }`}
              title={
                supabaseReady
                  ? "Terhubung ke proyek Supabase"
                  : "Mode lokal browser (.env.local Supabase belum diisi)"
              }
            >
              <Cloud className="w-3.5 h-3.5" />
              {dataSource === "supabase" ? "Supabase Cloud" : "Mode Lokal"}
            </span>

            {userEmail ? (
              <div className="flex items-center gap-2">
                <span className="max-w-[140px] truncate text-xs text-slate-600">
                  {userEmail}
                </span>
                <button
                  type="button"
                  onClick={onSignOut}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Keluar
                </button>
              </div>
            ) : (
              <Link
                href="/login"
                className="inline-flex items-center gap-1 rounded-lg bg-sky-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-sky-800 transition"
              >
                <LogIn className="w-3.5 h-3.5" />
                {supabaseReady ? "Masuk Cloud" : "Setup Login"}
              </Link>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden rounded-lg p-2 text-slate-600 hover:bg-slate-100"
            aria-label="Buka menu navigasi"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {mobileOpen && (
          <div className="lg:hidden border-t border-slate-200 py-3 space-y-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleClick(item.id)}
                className={`flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium ${
                  activeTab === item.id
                    ? "bg-sky-50 text-sky-900"
                    : "text-slate-700 hover:bg-slate-100"
                }`}
              >
                {item.icon}
                {item.label}
              </button>
            ))}
            <div className="pt-2 flex items-center justify-between px-3">
              <span className="text-xs text-slate-500">
                {dataSource === "supabase" ? "Supabase Cloud" : "Mode Lokal Browser"}
              </span>
              {userEmail ? (
                <button
                  type="button"
                  onClick={onSignOut}
                  className="text-xs font-semibold text-rose-600"
                >
                  Keluar ({userEmail})
                </button>
              ) : (
                <Link href="/login" className="text-xs font-semibold text-sky-800">
                  Masuk / Setup Supabase
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
