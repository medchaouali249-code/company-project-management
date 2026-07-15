"use client";

import { Plus, MapPin, Image as ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";

export default function ProjectsList() {
  const router = useRouter();
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-4">
          <h1 className="text-2xl font-bold text-gray-900">المشاريع</h1>
          <div className="flex gap-3">
            <button className="px-5 py-2 rounded-full text-sm font-medium bg-[#111827] text-white">المشاريع الجارية <span className="bg-white/20 px-2 py-0.5 rounded-full ml-1 text-xs">5</span></button>
            <button className="px-5 py-2 rounded-full text-sm font-medium text-gray-500 bg-white border border-gray-100 hover:bg-gray-50 transition-colors">المتأخرة <span className="bg-gray-100 px-2 py-0.5 rounded-full ml-1 text-xs">3</span></button>
            <button className="px-5 py-2 rounded-full text-sm font-medium text-gray-500 bg-white border border-gray-100 hover:bg-gray-50 transition-colors">المكتملة <span className="bg-gray-100 px-2 py-0.5 rounded-full ml-1 text-xs">0</span></button>
            <button className="px-5 py-2 rounded-full text-sm font-medium text-gray-500 bg-white border border-gray-100 hover:bg-gray-50 transition-colors">جميع المشاريع <span className="bg-gray-100 px-2 py-0.5 rounded-full ml-1 text-xs">8</span></button>
          </div>
        </div>
        
      {/* New Project Button */}
        <div className="self-start">
          <button 
            onClick={() => router.push("/projects/new")}
            className="bg-green-600 hover:bg-green-700 text-white px-5 py-2.5 rounded-xl font-medium text-sm flex items-center gap-2 transition-colors">
            <Plus className="w-5 h-5" />
            مشروع جديد
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-right text-sm">
            <thead className="bg-gray-50/50 border-b border-gray-100 text-gray-500">
              <tr>
                <th className="py-4 px-6 font-medium">المشروع</th>
                <th className="py-4 px-6 font-medium">الحالة</th>
                <th className="py-4 px-6 font-medium">آخر تحديث</th>
                <th className="py-4 px-6 font-medium text-center">المتبقي</th>
                <th className="py-4 px-6 font-medium w-48">نسبة الإنجاز</th>
                <th className="py-4 px-6 font-medium">صورة المشروع</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              <ProjectListRow 
                name="مشروع فلل النرجس" 
                progress={24} 
                remaining="منتهي" 
                date="2024-07-09T22:42:48.279Z" 
                status="جاري" 
              />
              <ProjectListRow 
                name="مشروع الاستراحة" 
                progress={0} 
                remaining="منتهي" 
                date="2024-07-09T19:52:48.279Z" 
                status="جاري" 
              />
              <ProjectListRow 
                name="مشروع مستودعات الرياض" 
                progress={0} 
                remaining="منتهي" 
                date="2024-05-17T00:00:00.000Z" 
                status="جاري" 
              />
              <ProjectListRow 
                name="مشروع تشطيب مكتب الراجحي" 
                progress={0} 
                remaining="منتهي" 
                date="2024-05-16T00:00:00.000Z" 
                status="جاري" 
              />
              <ProjectListRow 
                name="مشروع فيلا الياسمين" 
                progress={0} 
                remaining="منتهي" 
                date="2024-05-15T00:00:00.000Z" 
                status="جاري" 
              />
            </tbody>
          </table>
        </div>
        
        {/* Pagination mock */}
        <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between text-sm text-gray-500">
          <div>عرض 1 إلى 5 من أصل 8 مشاريع</div>
          <div className="flex gap-1">
            <button className="px-3 py-1 border border-gray-200 rounded hover:bg-gray-50" disabled>السابق</button>
            <button className="px-3 py-1 border border-gray-200 rounded bg-[#111827] text-white">1</button>
            <button className="px-3 py-1 border border-gray-200 rounded hover:bg-gray-50">2</button>
            <button className="px-3 py-1 border border-gray-200 rounded hover:bg-gray-50">التالي</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProjectListRow({ name, progress, remaining, date, status }: { name: string, progress: number, remaining: string, date: string, status: string }) {
  const router = useRouter();
  return (
    <tr className="hover:bg-gray-50/50 transition-colors cursor-pointer" onClick={() => router.push(`/projects/1`)}>
      <td className="py-4 px-6">
        <div className="font-bold text-gray-900 mb-1">{name}</div>
        <div className="flex items-center gap-1 text-xs text-gray-400">
          <MapPin className="w-3.5 h-3.5" />
          موقع المشروع
        </div>
      </td>
      <td className="py-4 px-6">
        <span className="px-3 py-1 rounded-full text-xs font-bold bg-green-50 text-green-600 border border-green-100">
          {status}
        </span>
      </td>
      <td className="py-4 px-6 text-sm text-gray-500" dir="ltr">
        {date}
      </td>
      <td className="py-4 px-6 text-center text-gray-500 text-sm font-medium">{remaining}</td>
      <td className="py-4 px-6">
        <div className="flex items-center gap-3">
          <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
            {progress > 0 && <div className="h-full bg-green-500 rounded-full" style={{ width: `${progress}%` }}></div>}
          </div>
          <span className="text-xs font-bold text-gray-700 w-8">{progress}%</span>
        </div>
      </td>
      <td className="py-4 px-6">
        <div className="w-12 h-12 rounded-lg bg-gray-50 border border-gray-100 flex flex-col items-center justify-center text-[10px] text-gray-400">
          <ImageIcon className="w-4 h-4 mb-0.5 opacity-50" />
          لا توجد
        </div>
      </td>
    </tr>
  );
}
