
"use client";

import { useState } from "react";
import {
  Compass, Bell, UserRound, ArrowUpRight, ArrowRight,
  CalendarDays, Clock3, Sparkles, Trophy, Star, Globe2,
  House, Map, Luggage, Wifi, Menu, X, Plane, ChevronRight,
} from "lucide-react";

const destinations = [
  {
    name: "Kyoto",
    country: "Japan",
    category: "Culture & discovery",
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=900",
  },
  {
    name: "Santorini",
    country: "Greece",
    category: "Coastal escape",
    image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?w=900",
  },
  {
    name: "Swiss Alps",
    country: "Switzerland",
    category: "Nature & adventure",
    image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=900",
  },
];

const navigation = [
  { label: "Home", icon: House },
  { label: "Explore", icon: Map },
  { label: "My Trips", icon: Luggage },
  { label: "Moments", icon: Trophy },
];

export default function Home() {
  const [activeTab, setActiveTab] = useState("Home");
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="min-h-screen overflow-hidden bg-[#F4F9FF] text-[#173B60]">
      {/* Soft background decoration */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-sky-200/40 blur-[120px]" />
        <div className="absolute -right-40 top-96 h-96 w-96 rounded-full bg-blue-100/70 blur-[120px]" />
      </div>

      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b border-blue-100 bg-white/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-5 py-4 lg:px-10">
          <a href="#" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#4D9FE0] to-[#256DAA] text-white shadow-lg shadow-blue-200">
              <Compass size={23} />
            </div>
            <span className="text-xl font-bold tracking-tight">
              Voyage<span className="text-[#4D9FE0]">X</span>
            </span>
          </a>

          <nav className="hidden items-center gap-9 md:flex">
            {navigation.map((item) => (
              <button
                key={item.label}
                onClick={() => setActiveTab(item.label)}
                className={`text-sm transition ${
                  activeTab === item.label
                    ? "font-semibold text-[#256DAA]"
                    : "text-[#71869D] hover:text-[#256DAA]"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="hidden items-center gap-5 md:flex">
            <button
              aria-label="Notifications"
              className="relative text-[#71869D] transition hover:text-[#256DAA]"
            >
              <Bell size={21} />
              <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-[#4D9FE0]" />
            </button>
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-blue-100 bg-[#E8F3FC]">
              <UserRound size={19} className="text-[#256DAA]" />
            </div>
          </div>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            className="rounded-lg border border-blue-100 p-2 text-[#256DAA] md:hidden"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {menuOpen && (
          <div className="border-t border-blue-100 bg-white px-5 py-4 md:hidden">
            {navigation.map((item) => (
              <button
                key={item.label}
                onClick={() => {
                  setActiveTab(item.label);
                  setMenuOpen(false);
                }}
                className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-sm text-[#55718E] hover:bg-[#F4F9FF]"
              >
                <item.icon size={18} />
                {item.label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* Main content */}
      <div className="relative z-10 mx-auto max-w-[1400px] px-5 py-10 lg:px-10 lg:py-14">

        {/* Welcome */}
        <section className="mb-10">
          <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#4D9FE0]">
            <Sparkles size={15} />
            YOUR JOURNEY STARTS HERE
          </div>

          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <h1 className="text-3xl font-semibold tracking-tight text-[#173B60] sm:text-4xl lg:text-5xl">
                Every journey
                <br className="sm:hidden" /> has a story.
              </h1>
              <p className="mt-4 max-w-xl text-sm leading-7 text-[#71869D] sm:text-base">
                Discover new places, collect unforgettable moments and
                make every destination part of your story.
              </p>
            </div>

            <div className="flex items-center gap-2 self-start rounded-full border border-green-100 bg-green-50 px-4 py-2 text-xs text-green-700 md:self-auto">
              <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
              You're connected
            </div>
          </div>
        </section>

        {/* Upcoming journey */}
        <section className="mb-14">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4D9FE0]">
                YOUR NEXT JOURNEY
              </p>
              <h2 className="mt-2 text-2xl font-semibold text-[#173B60]">
                Something exciting awaits.
              </h2>
            </div>
            <button className="hidden items-center gap-2 text-sm text-[#256DAA] transition hover:text-[#4D9FE0] sm:flex">
              View all trips <ArrowRight size={16} />
            </button>
          </div>

          <div className="group relative overflow-hidden rounded-3xl border border-blue-100 bg-[#DCEEFF] shadow-sm">
            <div className="absolute inset-0">
              <img
                src="https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1600"
                alt="Paris skyline"
                className="h-full w-full object-cover opacity-30 transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#EAF5FF] via-[#EAF5FF]/90 to-[#EAF5FF]/40" />
            </div>

            <div className="relative grid gap-10 p-7 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-end">
              <div>
                <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/75 px-3 py-2 text-xs font-medium text-[#256DAA]">
                  <Plane size={14} />
                  UPCOMING ADVENTURE
                </div>

                <div className="flex flex-wrap items-center gap-5 sm:gap-9">
                  <div>
                    <p className="text-4xl font-bold text-[#173B60] sm:text-5xl">PAR</p>
                    <p className="mt-2 text-sm text-[#71869D]">Paris, France</p>
                  </div>

                  <div className="flex min-w-20 flex-1 flex-col items-center gap-2 sm:max-w-32">
                    <Plane size={21} className="rotate-90 text-[#4D9FE0]" />
                    <div className="relative h-px w-full bg-gradient-to-r from-[#A9D5F5] to-[#4D9FE0]">
                      <span className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#4D9FE0]" />
                    </div>
                    <span className="text-[10px] uppercase tracking-widest text-[#71869D]">
                      Your route
                    </span>
                  </div>

                  <div>
                    <p className="text-4xl font-bold text-[#173B60] sm:text-5xl">LON</p>
                    <p className="mt-2 text-sm text-[#71869D]">London, UK</p>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap gap-5 text-xs text-[#55718E]">
                  <span className="flex items-center gap-2">
                    <CalendarDays size={15} className="text-[#4D9FE0]" />
                    Your travel date
                  </span>
                  <span className="flex items-center gap-2">
                    <Clock3 size={15} className="text-[#4D9FE0]" />
                    Approx. 35 min tunnel crossing
                  </span>
                </div>
              </div>

              <button className="flex items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-[#4D9FE0] to-[#256DAA] px-6 py-4 text-sm font-semibold text-white shadow-lg shadow-blue-200 transition hover:-translate-y-1 hover:shadow-blue-300">
                Explore Journey
                <ArrowUpRight size={18} />
              </button>
            </div>
          </div>
        </section>

        {/* Discover */}
        <section className="mb-14">
          <div className="mb-6 flex items-end justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4D9FE0]">
                THE WORLD IS YOURS
              </p>
              <h2 className="mt-2 text-2xl font-semibold text-[#173B60]">
                Discover somewhere new.
              </h2>
              <p className="mt-2 text-sm text-[#71869D]">
                A little inspiration for your next adventure.
              </p>
            </div>
            <button className="hidden items-center gap-2 text-sm text-[#256DAA] sm:flex">
              Explore all <ArrowRight size={16} />
            </button>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {destinations.map((destination) => (
              <article
                key={destination.name}
                className="group overflow-hidden rounded-2xl border border-blue-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-100"
              >
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={destination.image}
                    alt={destination.name}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#173B60]/80 via-transparent to-transparent" />

                  <div className="absolute bottom-4 left-4">
                    <p className="text-xs text-blue-100">{destination.country}</p>
                    <h3 className="mt-1 text-2xl font-semibold text-white">
                      {destination.name}
                    </h3>
                  </div>

                  <button
                    aria-label={`Explore ${destination.name}`}
                    className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/50 bg-white/20 text-white backdrop-blur-md transition hover:bg-[#256DAA]"
                  >
                    <ArrowUpRight size={19} />
                  </button>
                </div>

                <div className="flex items-center justify-between p-4">
                  <span className="text-xs text-[#71869D]">
                    {destination.category}
                  </span>
                  <ChevronRight size={17} className="text-[#4D9FE0]" />
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Tunnel Experience */}
        <section className="mb-14">
          <div className="relative overflow-hidden rounded-3xl border border-blue-200 bg-gradient-to-br from-[#E5F3FF] to-[#DCEEFF]">
            <div className="absolute -right-20 -top-32 h-80 w-80 rounded-full bg-sky-200/60 blur-[100px]" />
            <div className="absolute -bottom-32 left-1/3 h-64 w-64 rounded-full bg-blue-200/60 blur-[100px]" />

            <div className="relative grid gap-8 p-7 sm:p-10 lg:grid-cols-[1fr_0.7fr] lg:items-center">
              <div>
                <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/70 px-3 py-2 text-xs text-[#256DAA]">
                  <Sparkles size={14} />
                  A VOYAGEX SPECIAL
                </div>

                <h2 className="max-w-xl text-3xl font-semibold leading-tight text-[#173B60] sm:text-4xl">
                  The journey doesn't stop when the internet does.
                </h2>

                <p className="mt-4 max-w-lg text-sm leading-7 text-[#55718E]">
                  Get ready for a different kind of adventure.
                  Explore, play and discover during your tunnel crossing,
                  even without an internet connection.
                </p>

                <div className="mt-7 flex flex-wrap gap-3">
                  <button className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#4D9FE0] to-[#256DAA] px-5 py-3 text-sm font-semibold text-white shadow-md shadow-blue-200 transition hover:-translate-y-1">
                    Prepare my experience
                    <ArrowRight size={17} />
                  </button>
                  <span className="flex items-center gap-2 rounded-xl border border-blue-200 bg-white/60 px-4 py-3 text-xs text-[#256DAA]">
                    <Wifi size={15} />
                    Offline preparation
                  </span>
                </div>
              </div>

              <div className="relative hidden aspect-square items-center justify-center lg:flex">
                <div className="absolute h-64 w-64 rounded-full border border-blue-300/60" />
                <div className="absolute h-48 w-48 rounded-full border border-sky-300/70" />
                <div className="absolute h-36 w-36 rounded-full bg-blue-300/30 blur-2xl" />
                <div className="relative flex h-28 w-28 items-center justify-center rounded-full border border-blue-200 bg-white/80 shadow-xl shadow-blue-200/50">
                  <Globe2 size={58} strokeWidth={1} className="text-[#4D9FE0]" />
                </div>
                <div className="absolute right-10 top-10 rounded-xl border border-blue-100 bg-white/90 px-3 py-2 text-xs text-[#256DAA] shadow-sm">
                  Offline mode
                </div>
                <div className="absolute bottom-10 left-4 rounded-xl border border-blue-100 bg-white/90 px-3 py-2 text-xs text-[#256DAA] shadow-sm">
                  35 min adventure
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Travel moments */}
        <section className="mb-10">
          <div className="mb-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4D9FE0]">
              YOUR STORY SO FAR
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-[#173B60]">
              Your travel moments.
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-50 text-[#4D9FE0]">
                <Globe2 size={22} />
              </div>
              <p className="mt-5 text-3xl font-bold text-[#173B60]">08</p>
              <p className="mt-1 text-sm text-[#71869D]">Places explored</p>
            </div>

            <div className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-[#4D9FE0]">
                <Trophy size={22} />
              </div>
              <p className="mt-5 text-3xl font-bold text-[#173B60]">05</p>
              <p className="mt-1 text-sm text-[#71869D]">Achievements unlocked</p>
            </div>

            <div className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-50 text-[#256DAA]">
                <Star size={22} />
              </div>
              <p className="mt-5 text-3xl font-bold text-[#173B60]">420</p>
              <p className="mt-1 text-sm text-[#71869D]">Travel experience XP</p>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="flex flex-col items-center justify-between gap-4 border-t border-blue-100 pt-7 text-xs text-[#8A9DB2] sm:flex-row">
          <div className="flex items-center gap-2">
            <Compass size={17} className="text-[#4D9FE0]" />
            <span>VoyageX — Beyond Every Journey.</span>
          </div>
          <p>Discover more. Experience more.</p>
        </footer>
      </div>
    </main>
  );
}
