// import Image from "next/image";

// export default function Home() {
//   return (
//     <main className="flex min-h-screen flex-col items-center justify-between p-24">
//       <div className="z-10 w-full max-w-5xl items-center justify-between font-mono text-sm lg:flex">
//         <p className="fixed left-0 top-0 flex w-full justify-center border-b border-gray-300 bg-gradient-to-b from-zinc-200 pb-6 pt-8 backdrop-blur-2xl dark:border-neutral-800 dark:bg-zinc-800/30 dark:from-inherit lg:static lg:w-auto  lg:rounded-xl lg:border lg:bg-gray-200 lg:p-4 lg:dark:bg-zinc-800/30">
//           Get started by editing&nbsp;
//           <code className="font-mono font-bold">src/app/page.tsx</code>
//         </p>
//         <div className="fixed bottom-0 left-0 flex h-48 w-full items-end justify-center bg-gradient-to-t from-white via-white dark:from-black dark:via-black lg:static lg:size-auto lg:bg-none">
//           <a
//             className="pointer-events-none flex place-items-center gap-2 p-8 lg:pointer-events-auto lg:p-0"
//             href="https://vercel.com?utm_source=create-next-app&utm_medium=appdir-template&utm_campaign=create-next-app"
//             target="_blank"
//             rel="noopener noreferrer"
//           >
//             By{" "}
//             <Image
//               src="/vercel.svg"
//               alt="Vercel Logo"
//               className="dark:invert"
//               width={100}
//               height={24}
//               priority
//             />
//           </a>
//         </div>
//       </div>

//       <div className="relative z-[-1] flex place-items-center before:absolute before:h-[300px] before:w-full before:-translate-x-1/2 before:rounded-full before:bg-gradient-radial before:from-white before:to-transparent before:blur-2xl before:content-[''] after:absolute after:-z-20 after:h-[180px] after:w-full after:translate-x-1/3 after:bg-gradient-conic after:from-sky-200 after:via-blue-200 after:blur-2xl after:content-[''] before:dark:bg-gradient-to-br before:dark:from-transparent before:dark:to-blue-700 before:dark:opacity-10 after:dark:from-sky-900 after:dark:via-[#0141ff] after:dark:opacity-40 sm:before:w-[480px] sm:after:w-[240px] before:lg:h-[360px]">
//         <Image
//           className="relative dark:drop-shadow-[0_0_0.3rem_#ffffff70] dark:invert"
//           src="/next.svg"
//           alt="Next.js Logo"
//           width={180}
//           height={37}
//           priority
//         />
//       </div>

//       <div className="mb-32 grid text-center lg:mb-0 lg:w-full lg:max-w-5xl lg:grid-cols-4 lg:text-left">
//         <a
//           href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template&utm_campaign=create-next-app"
//           className="group rounded-lg border border-transparent px-5 py-4 transition-colors hover:border-gray-300 hover:bg-gray-100 hover:dark:border-neutral-700 hover:dark:bg-neutral-800/30"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           <h2 className="mb-3 text-2xl font-semibold">
//             Docs{" "}
//             <span className="inline-block transition-transform group-hover:translate-x-1 motion-reduce:transform-none">
//               -&gt;
//             </span>
//           </h2>
//           <p className="m-0 max-w-[30ch] text-sm opacity-50">
//             Find in-depth information about Next.js features and API.
//           </p>
//         </a>

//         <a
//           href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//           className="group rounded-lg border border-transparent px-5 py-4 transition-colors hover:border-gray-300 hover:bg-gray-100 hover:dark:border-neutral-700 hover:dark:bg-neutral-800/30"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           <h2 className="mb-3 text-2xl font-semibold">
//             Learn{" "}
//             <span className="inline-block transition-transform group-hover:translate-x-1 motion-reduce:transform-none">
//               -&gt;
//             </span>
//           </h2>
//           <p className="m-0 max-w-[30ch] text-sm opacity-50">
//             Learn about Next.js in an interactive course with&nbsp;quizzes!
//           </p>
//         </a>

//         <a
//           href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template&utm_campaign=create-next-app"
//           className="group rounded-lg border border-transparent px-5 py-4 transition-colors hover:border-gray-300 hover:bg-gray-100 hover:dark:border-neutral-700 hover:dark:bg-neutral-800/30"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           <h2 className="mb-3 text-2xl font-semibold">
//             Templates{" "}
//             <span className="inline-block transition-transform group-hover:translate-x-1 motion-reduce:transform-none">
//               -&gt;
//             </span>
//           </h2>
//           <p className="m-0 max-w-[30ch] text-sm opacity-50">
//             Explore starter templates for Next.js.
//           </p>
//         </a>

//         <a
//           href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template&utm_campaign=create-next-app"
//           className="group rounded-lg border border-transparent px-5 py-4 transition-colors hover:border-gray-300 hover:bg-gray-100 hover:dark:border-neutral-700 hover:dark:bg-neutral-800/30"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           <h2 className="mb-3 text-2xl font-semibold">
//             Deploy{" "}
//             <span className="inline-block transition-transform group-hover:translate-x-1 motion-reduce:transform-none">
//               -&gt;
//             </span>
//           </h2>
//           <p className="m-0 max-w-[30ch] text-balance text-sm opacity-50">
//             Instantly deploy your Next.js site to a shareable URL with Vercel.
//           </p>
//         </a>
//       </div>
//     </main>
//   );
// }
"use client";
import axios from "axios";
import React, { useMemo, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import Link from "next/link";
import { useRouter } from "next/navigation";  

import {
  ArrowLeftRight,
  Bell,
  Check,
  Clock,
  X,
  Sparkles,
  ShieldCheck,
  User2,
  CalendarDays,
  Info,
  LogOut,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

/* =========================
   Types
========================= */
type User = { id: "A" | "B"; name: string; color: string };
type Slot = {
  id: string;
  userId: User["id"];
  title: string;
  day: number; // 0..6
  start: string; // "HH:MM"
  end: string; // "HH:MM"
  swappable: boolean;
};
type SwapRequest = {
  id: string;
  fromUserId: User["id"];
  toUserId: User["id"];
  offeredSlotId: string;
  requestedSlotId: string;
  status: "pending" | "accepted" | "rejected";
};

/* =========================
   Constants & Utils
========================= */
const DAY = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
const toMinutes = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
};
const byStart = (a: Slot, b: Slot) => toMinutes(a.start) - toMinutes(b.start);
const tr = (s: string, e: string) => `${s} – ${e}`;

/* Seed data (from your spec) */
const SEED_USERS: User[] = [
  { id: "A", name: "User A", color: "#5b8eff" },
  { id: "B", name: "User B", color: "#22c55e" },
];

const SEED_SLOTS: Slot[] = [
  { id: "s1", userId: "A", title: "Team Meeting", day: 2, start: "10:00", end: "11:00", swappable: true },
  { id: "s2", userId: "B", title: "Focus Block", day: 3, start: "14:00", end: "15:00", swappable: true },
];

/* =========================
   Page (Modern Glass UI)
========================= */
export default function Page(): JSX.Element {
  const [users] = useState<User[]>(SEED_USERS);
  const [slots, setSlots] = useState<Slot[]>(SEED_SLOTS);
  const [requests, setRequests] = useState<SwapRequest[]>([]);
  const [viewAs, setViewAs] = useState<User["id"]>("A");
  const [theme, setTheme] = useState<"light" | "dark">("light");
const router = useRouter();
  const me = users.find((u) => u.id === viewAs)!;
  const other = users.find((u) => u.id !== viewAs)!;

  const mySlots = useMemo(() => slots.filter((s) => s.userId === me.id).sort(byStart), [slots, me.id]);
  const otherSlots = useMemo(() => slots.filter((s) => s.userId === other.id).sort(byStart), [slots, other.id]);

  const myPending = requests.filter((r) => r.toUserId === me.id && r.status === "pending");

  /* Actions */
  const toggleSwappable = (slotId: string) => {
    setSlots((prev) => prev.map((s) => (s.id === slotId ? { ...s, swappable: !s.swappable } : s)));
  };
  async function logout() {
    try {
      await axios.get("/api/users/logout");
      toast.success("Logout successful");
      router.push("/login");
    } catch (error: any) {
      console.log(error.message);
      toast.error(error.message);
    }
  }
  const requestSwap = (offeredSlotId: string, requestedSlotId: string) => {
    const req: SwapRequest = {
      id: crypto.randomUUID(),
      fromUserId: me.id,
      toUserId: other.id,
      offeredSlotId,
      requestedSlotId,
      status: "pending",
    };
    setRequests((prev) => [req, ...prev]);
  };

  const acceptSwap = (reqId: string) => {
    const req = requests.find((r) => r.id === reqId);
    if (!req) return;
    const offered = slots.find((s) => s.id === req.offeredSlotId);
    const requested = slots.find((s) => s.id === req.requestedSlotId);
    if (!offered || !requested) return;

    setSlots((prev) =>
      prev.map((s) => {
        if (s.id === offered.id) return { ...s, userId: requested.userId, swappable: false };
        if (s.id === requested.id) return { ...s, userId: offered.userId, swappable: false };
        return s;
      }),
    );
    setRequests((prev) => prev.map((r) => (r.id === reqId ? { ...r, status: "accepted" } : r)));
  };

  const rejectSwap = (reqId: string) => {
    setRequests((prev) => prev.map((r) => (r.id === reqId ? { ...r, status: "rejected" } : r)));
  };

  /* Choose one of my swappable slots by default when requesting */
  const mySwappable = mySlots.find((s) => s.swappable);

  return (
    <div className={theme === "dark" ? "dark" : ""}>
      <main
        className="
          min-h-screen text-slate-900 dark:text-slate-100
          bg-gradient-to-br from-[#0ea5e9]/10 via-[#8b5cf6]/10 to-[#22c55e]/10
          dark:from-[#0ea5e9]/20 dark:via-[#8b5cf6]/20 dark:to-[#22c55e]/20
          transition-colors
        "
      >
        {/* Header */}
        <header className="max-w-7xl mx-auto px-6 pt-8 pb-4 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl grid place-items-center bg-black text-white dark:bg-white dark:text-black">
              <CalendarDays size={18} />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight">Swappable Calendar</h1>
              <p className="text-sm text-slate-600 dark:text-slate-300">Trade calendar blocks with approval flow</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Badge icon={<ShieldCheck size={14} />} label="Conflict-safe" />
            <Badge icon={<Sparkles size={14} />} label="Modern UI" />
            <button
              onClick={logout}
              className="rounded-xl border px-3 py-2 text-sm bg-white/70 dark:bg-slate-900/50 backdrop-blur hover:bg-white/90 dark:hover:bg-slate-900 transition shadow-sm"
              title="Toggle theme"
            >
              Logout
            </button>
          </div>
        </header>

        {/* Top Controls */}
        <section className="max-w-7xl mx-auto px-6">
          <div
            className="
              rounded-3xl border shadow-lg p-4 md:p-6
              bg-white/55 dark:bg-slate-900/50 backdrop-blur-xl
              ring-1 ring-black/5 dark:ring-white/10
            "
          >
            <div className="flex flex-col md:flex-row md:items-center gap-3 md:justify-between">
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-xl grid place-items-center bg-gradient-to-br from-indigo-500 to-sky-500 text-white">
                  <User2 size={18} />
                </div>
                <div>
                  <div className="text-sm font-semibold">Viewing as</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    Switch to test both sides of the flow
                  </div>
                </div>
              </div>

              <div className="flex gap-2">
                {users.map((u) => (
                  <ToggleButton key={u.id} active={viewAs === u.id} onClick={() => setViewAs(u.id)}>
                    {u.name}
                  </ToggleButton>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Boards + Notifications */}
        <section className="max-w-7xl mx-auto px-6 py-8 grid lg:grid-cols-[1.2fr_0.8fr] gap-6">
          <div className="grid md:grid-cols-2 gap-6">
            <UserBoard
              title={`${me.name} (You)`}
              color={me.color}
              slots={mySlots}
              onToggleSwappable={toggleSwappable}
            />

            <UserBoard
              title={other.name}
              color={other.color}
              slots={otherSlots}
              onRequestSwap={(requestedSlotId: string) => {
                if (!mySwappable) {
                  alert("Mark one of your events as swappable first.");
                  return;
                }
                requestSwap(mySwappable.id, requestedSlotId);
              }}
            />
          </div>

          {/* Notifications / Activity */}
          <div className="space-y-6">
            <Card className="p-5">
              <div className="flex items-center gap-2 mb-3">
                <Bell size={18} />
                <h3 className="font-semibold">Notifications</h3>
                <span className="ml-auto text-xs rounded-full border px-2 py-0.5">
                  {myPending.length} pending
                </span>
              </div>

              <AnimatePresence initial={false}>
                {myPending.length === 0 ? (
                  <div className="text-sm text-slate-500 flex items-center gap-2">
                    <Info size={14} /> No pending requests.
                  </div>
                ) : (
                  myPending.map((req) => (
                    <motion.div
                      key={req.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      className="rounded-xl border p-3 mb-2 bg-white/60 dark:bg-slate-900/40"
                    >
                      <RequestPreview req={req} users={users} slots={slots} />
                      <div className="flex gap-2 mt-3">
                        <ActionButton onClick={() => acceptSwap(req.id)} kind="success" icon={<Check size={16} />}>
                          Accept
                        </ActionButton>
                        <ActionButton onClick={() => rejectSwap(req.id)} kind="danger" icon={<X size={16} />}>
                          Reject
                        </ActionButton>
                      </div>
                    </motion.div>
                  ))
                )}
              </AnimatePresence>
            </Card>

            <Card className="p-5">
              <h3 className="font-semibold mb-3">Recent activity</h3>
              {requests.length === 0 ? (
                <div className="text-sm text-slate-500">No activity yet.</div>
              ) : (
                <div className="space-y-2">
                  {requests.map((r) => (
                    <div
                      key={r.id}
                      className="text-xs text-slate-700 dark:text-slate-300 flex items-center gap-2"
                    >
                      <ArrowLeftRight size={14} />
                      <span>
                        {users.find((u) => u.id === r.fromUserId)?.name} →{" "}
                        {users.find((u) => u.id === r.toUserId)?.name} • {r.status}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </Card>
          </div>
        </section>

        {/* Footer tip */}
        <div className="fixed bottom-5 inset-x-0 mx-auto w-max">
          <div
            className="
              rounded-full px-4 py-2 text-xs shadow-lg
              bg-black text-white/90 dark:bg-white dark:text-black
            "
          >
            <ArrowLeftRight className="inline -mt-0.5 mr-1" size={14} />
            Tip: Toggle your event to <b>Swappable</b> first, then request a swap.
          </div>
        </div>
      </main>
    </div>
  );
}

/* =========================
   UI Primitives
========================= */
function Card({ className = "", children }: { className?: string; children: React.ReactNode }) {
  return (
    <div
      className={`rounded-3xl border shadow-xl bg-white/55 dark:bg-slate-900/55 backdrop-blur-xl ring-1 ring-black/5 dark:ring-white/10 ${className}`}
    >
      {children}
    </div>
  );
}

function Badge({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full border px-2 py-1 text-xs bg-white/60 dark:bg-slate-900/60 backdrop-blur">
      {icon}
      {label}
    </span>
  );
}

function ToggleButton({
  active,
  onClick,
  children,
}: {
  active?: boolean;
  onClick?: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={[
        "rounded-xl px-3 py-2 text-sm transition shadow-sm border",
        "bg-white/70 hover:bg-white/90 dark:bg-slate-900/60 dark:hover:bg-slate-900",
        active ? "ring-2 ring-indigo-400 dark:ring-indigo-500" : "ring-0",
      ].join(" ")}
    >
      {children}
    </button>
  );
}

function ActionButton({
  kind,
  icon,
  onClick,
  children,
}: {
  kind: "success" | "danger" | "primary";
  icon?: React.ReactNode;
  onClick?: () => void;
  children: React.ReactNode;
}) {
  const styles =
    kind === "success"
      ? "bg-emerald-600 hover:bg-emerald-700 text-white"
      : kind === "danger"
      ? "bg-rose-600 hover:bg-rose-700 text-white"
      : "bg-black hover:bg-zinc-900 text-white";
  return (
    <button
      onClick={onClick}
      className={`inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm transition ${styles}`}
    >
      {icon}
      {children}
    </button>
  );
}

/* =========================
   Feature Components
========================= */
function UserBoard({
  title,
  color,
  slots,
  onToggleSwappable,
  onRequestSwap,
}: {
  title: string;
  color: string;
  slots: Slot[];
  onToggleSwappable?: (slotId: string) => void;
  onRequestSwap?: (slotId: string) => void;
}) {
  const grouped = useMemo(() => {
    const g = new Map<number, Slot[]>();
    for (const s of slots) {
      if (!g.has(s.day)) g.set(s.day, []);
      g.get(s.day)!.push(s);
    }
    for (const [k, arr] of g) g.set(k, arr.sort(byStart));
    return g;
  }, [slots]);

  return (
    <Card className="p-5">
      <div className="flex items-center gap-3 mb-4">
        <div className="h-3 w-3 rounded-full" style={{ background: color }} />
        <h2 className="font-semibold">{title}</h2>
      </div>

      {Array.from({ length: 7 }).map((_, day) => (
        <div key={day} className="mb-4">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">
            {DAY[day]}
          </div>

          <div className="flex flex-col gap-2">
            {grouped.get(day)?.map((slot) => (
              <motion.div
                key={slot.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ scale: 1.01 }}
                className="flex items-center justify-between rounded-2xl border p-3 bg-white/60 dark:bg-slate-900/40"
              >
                <div>
                  <div className="font-medium">{slot.title}</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1">
                    <Clock size={12} />
                    {tr(slot.start, slot.end)}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {onToggleSwappable && (
                    <button
                      onClick={() => onToggleSwappable(slot.id)}
                      className={`px-2 py-1 text-xs rounded-lg border transition ${
                        slot.swappable
                          ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-400/40"
                          : "bg-slate-200/40 dark:bg-slate-800/60"
                      }`}
                      title="Toggle swappable"
                    >
                      {slot.swappable ? "Swappable" : "Locked"}
                    </button>
                  )}

                  {onRequestSwap && slot.swappable && (
                    <button
                      onClick={() => onRequestSwap(slot.id)}
                      className="px-3 py-1.5 rounded-lg bg-gradient-to-r from-indigo-600 to-sky-600 text-white text-sm inline-flex items-center gap-2 shadow hover:opacity-95 active:scale-[0.99]"
                      title="Request swap"
                    >
                      <ArrowLeftRight size={14} />
                      Swap
                    </button>
                  )}
                </div>
              </motion.div>
            )) || (
              <div className="text-xs text-slate-400 rounded-xl border p-3">No events.</div>
            )}
          </div>
        </div>
      ))}
    </Card>
  );
}

function RequestPreview({
  req,
  slots,
  users,
}: {
  req: SwapRequest;
  slots: Slot[];
  users: User[];
}) {
  const offered = slots.find((s) => s.id === req.offeredSlotId);
  const requested = slots.find((s) => s.id === req.requestedSlotId);
  const from = users.find((u) => u.id === req.fromUserId);
  if (!offered || !requested || !from) return null;

  return (
    <div className="text-sm">
      <div className="font-medium mb-1">{from.name} wants to swap</div>
      <div className="grid sm:grid-cols-2 gap-2">
        <div className="rounded-lg border p-2 bg-white/60 dark:bg-slate-900/40">
          <div className="text-xs text-slate-500 mb-0.5">They offer</div>
          <div className="font-medium">{offered.title}</div>
          <div className="text-xs text-slate-500">
            {DAY[offered.day]}, {tr(offered.start, offered.end)}
          </div>
        </div>
        <div className="rounded-lg border p-2 bg-white/60 dark:bg-slate-900/40">
          <div className="text-xs text-slate-500 mb-0.5">In exchange for</div>
          <div className="font-medium">{requested.title}</div>
          <div className="text-xs text-slate-500">
            {DAY[requested.day]}, {tr(requested.start, requested.end)}
          </div>
        </div>
      </div>
    </div>
  );
}
