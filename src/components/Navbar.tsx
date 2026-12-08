"use client";

import Link from "next/link";
import { useState } from "react";
import {
  BarChart3,
  BookOpen,
  Calculator,
  Database,
  Layers,
  LogIn,
  LogOut,
  Menu,
  PlayCircle,
  Settings,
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
  onSignOut: () => void;
}

export function Navbar({
  activeTab,
  onSelectTab,
  userEmail,
  onSignOut,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: { id: AppTab; label: string; icon: React.ReactNode }[] = [
    { id: "dashboard", label: "Beranda", icon: <BarChart3 className="w-4 h-4" /> },
    { id: "cat", label: "Simulasi CAT", icon: <PlayCircle className="w-4 h-4" /> },
    { id: "practice", label: "Latihan Bab", icon: <Database className="w-4 h-4" /> },
    { id: "notes", label: "Materi", icon: <BookOpen className="w-4 h-4" /> },
    { id: "calculator", label: "Kalkulator", icon: <Calculator className="w-4 h-4" /> },
    { id: "admin", label: "Kelola Soal", icon: <Settings className="w-4 h-4" /> },
  ];

  const handleClick = (id: AppTab) => {
    onSelectTab(id);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex h-15 items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => handleClick("dashboard")}
            className="flex items-center gap-2.5 text-left shrink-0"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-900 text-white font-bold text-xs">
              BPS
            </div>
            <div>
              <div className="text-sm font-bold text-slate-900 leading-tight">
                Bank Soal SKB Statistisi
              </div>
              <div className="text-[11px] text-slate-500">
                Persiapan CAT BKN
              </div>
            </div>
          </button>

          <nav className="hidden md:flex items-center gap-0.5 lg:gap-1">
            {navItems.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleClick(item.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 lg:px-3 py-1.5 text-xs lg:text-sm font-medium whitespace-nowrap transition ${
                    active
                      ? "bg-sky-50 text-sky-900"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  {item.icon}
                  {item.label}
                </button>
              );
            })}
            <Link
              href="/hafalan"
              className="inline-flex items-center gap-1.5 rounded-lg bg-amber-50 px-2.5 lg:px-3 py-1.5 text-xs lg:text-sm font-semibold text-amber-900 hover:bg-amber-100 whitespace-nowrap transition"
            >
              <Layers className="w-4 h-4" />
              Hafalan
            </Link>
          </nav>

          <div className="hidden md:flex items-center gap-2 shrink-0">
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
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-50 transition"
              >
                <LogIn className="w-3.5 h-3.5" />
                Masuk
              </Link>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="md:hidden rounded-lg p-2 text-slate-600 hover:bg-slate-100"
            aria-label="Buka menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <>
          <div
            className="md:hidden fixed inset-0 top-15 z-20 bg-slate-900/25"
            onClick={() => setMobileOpen(false)}
          />
          <div className="md:hidden relative z-30 border-t border-slate-200 bg-white px-4 py-3 space-y-1 shadow-lg">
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
            <Link
              href="/hafalan"
              onClick={() => setMobileOpen(false)}
              className="flex w-full items-center gap-2 rounded-lg bg-amber-50 px-3 py-2 text-sm font-semibold text-amber-900 hover:bg-amber-100"
            >
              <Layers className="w-4 h-4" />
              Kartu Hafalan Santai
            </Link>
            <div className="pt-2 border-t border-slate-100 px-3">
              {userEmail ? (
                <button
                  type="button"
                  onClick={onSignOut}
                  className="text-xs font-semibold text-rose-600"
                >
                  Keluar ({userEmail})
                </button>
              ) : (
                <Link
                  href="/login"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-900"
                >
                  <LogIn className="w-3.5 h-3.5" />
                  Masuk Akun
                </Link>
              )}
            </div>
          </div>
        </>
      )}
    </header>
  );
}
