import Image from "next/image";

export function Topbar() {
  return (
    <header className="bg-white/80 backdrop-blur-md sticky top-0 z-10 border-b border-gray-100 px-8 py-4 flex items-center justify-between">
      <div className="flex items-center gap-4">
        {/* User profile section */}
        <div className="w-10 h-10 bg-gray-900 rounded-full flex items-center justify-center text-white font-bold overflow-hidden">
          <span className="text-sm">FA</span>
        </div>
        <div className="flex flex-col">
          <span className="text-sm font-bold text-gray-900">Fares Alharbi</span>
          <span className="text-xs text-gray-400">مدير النظام</span>
        </div>
      </div>
      <div>
        {/* Empty space or additional topbar items like notifications */}
      </div>
    </header>
  );
}
