// "use client";

// import Link from "next/link";

// const navigationItems = [
//   { icon: "◈", label: "Overview", active: true },
//   { icon: "▣", label: "Repositories", active: false },
//   { icon: "◉", label: "Analysis History", active: false },
//   { icon: "⚙", label: "Settings", active: false },
//   {
//     label: "Repositories",
//     href: "/repositories",
//   }
// ];

// export default function Sidebar() {
//   return (
//     <aside className="flex w-full shrink-0 flex-col border-b border-white/10 bg-[#0e1527] p-5 lg:min-h-screen lg:w-64 lg:border-b-0 lg:border-r lg:p-6">
//       {/* BRAND */}
//       <div className="mb-8 flex items-center gap-3">
//         <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-600 text-xl font-bold shadow-lg shadow-violet-900/30">
//           T
//         </div>

//         <div>
//           <h1 className="font-bold tracking-tight text-white">
//             TestImpact AI
//           </h1>

//           <p className="text-xs text-gray-500">
//             Intelligent test analysis
//           </p>
//         </div>
//       </div>

//       {/* NAVIGATION */}
//       <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-gray-500">
//         Workspace
//       </p>

//       <nav className="flex gap-2 overflow-x-auto lg:flex-col">
//         {navigationItems.map((item) => (
//           <div
//             key={item.label}
//             className={`flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-sm transition ${
//               item.active
//                 ? "bg-violet-600/15 font-medium text-violet-300"
//                 : "text-gray-400 hover:bg-white/5 hover:text-white"
//             }`}
//           >
//             <span className="text-lg">{item.icon}</span>
//             {item.label}
//           </div>
//         ))}
//       </nav>

//       <Link href="/repositories">
//         Repositories
//       </Link>

//       {/* FOOTER */}
//       <div className="mt-8 rounded-xl border border-white/10 bg-white/[0.03] p-4 lg:mt-auto">
//         <div className="mb-2 flex items-center gap-2">
//           <span className="h-2 w-2 rounded-full bg-emerald-400" />

//           <p className="text-xs font-medium text-gray-300">
//             Development environment
//           </p>
//         </div>

//         <p className="text-xs leading-5 text-gray-500">
//           TestImpact AI is running in local development mode.
//         </p>

//         <p className="mt-3 text-[10px] text-gray-600">
//           Version 0.1.0 · MVP
//         </p>
//       </div>
//     </aside>
//   );
// }



"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navigationItems = [
  {
    id: "overview",
    icon: "◈",
    label: "Overview",
    href: "/",
  },
  {
    id: "repositories",
    icon: "▣",
    label: "Repositories",
    href: "/repositories",
  },
  {
    id: "history",
    icon: "◉",
    label: "Analysis History",
    href: "/history",
  },
  {
    id: "settings",
    icon: "⚙",
    label: "Settings",
    href: "/settings",
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex w-full shrink-0 flex-col border-b border-white/10 bg-[#0e1527] p-5 lg:min-h-screen lg:w-64 lg:border-b-0 lg:border-r lg:p-6">

      {/* BRAND */}
      <Link href="/" className="mb-8 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-600 text-xl font-bold shadow-lg shadow-violet-900/30">
          T
        </div>

        <div>
          <h1 className="font-bold tracking-tight text-white">
            TestImpact AI
          </h1>

          <p className="text-xs text-gray-500">
            Intelligent test analysis
          </p>
        </div>
      </Link>

      {/* NAVIGATION TITLE */}
      <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-gray-500">
        Workspace
      </p>

      {/* NAVIGATION LINKS */}
      <nav className="flex gap-2 overflow-x-auto lg:flex-col">
        {navigationItems.map((item) => {
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.id}
              href={item.href}
              className={`flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-sm transition ${
                isActive
                  ? "bg-violet-600/15 font-medium text-violet-300"
                  : "text-gray-400 hover:bg-white/5 hover:text-white"
              }`}
            >
              <span className="text-lg">{item.icon}</span>
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* FOOTER */}
      <div className="mt-8 rounded-xl border border-white/10 bg-white/[0.03] p-4 lg:mt-auto">
        <div className="mb-2 flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />

          <p className="text-xs font-medium text-gray-300">
            Development environment
          </p>
        </div>

        <p className="text-xs leading-5 text-gray-500">
          TestImpact AI is running in local development mode.
        </p>

        <p className="mt-3 text-[10px] text-gray-600">
          Version 0.1.0 · MVP
        </p>
      </div>

    </aside>
  );
}
