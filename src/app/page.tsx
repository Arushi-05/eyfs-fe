"use client";

import { api } from "@/src/lib/axios";

// export default function Home() {
//   const testBackend = async () => {
//     const res = await api.get("/health");
//     console.log(res.data);
//   };

//   return (
//     <main className="p-6">
//       <button
//         className="px-4 py-2 bg-black text-white"
//         onClick={testBackend}
//       >
//         Test Backend
//       </button>
//     </main>
//   );
// }


export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <h1 className="text-4xl font-bold text-center text-white">Embodying Your future Self</h1>
    </div>
  );
}
