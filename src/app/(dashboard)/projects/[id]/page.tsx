"use client";

import { useState } from "react";
import { 
  MapPin, Image as ImageIcon, Plus, List, CalendarDays, Calendar,
  Clock, Download, Upload, FileText, BarChart2, DollarSign, Folder
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function ProjectDetails() {
  const [activeTab, setActiveTab] = useState("tracking");

  return (
    <div className="space-y-6">
      {/* Top Header Card */}
      <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex flex-col lg:flex-row-reverse gap-8">
        {/* Project Info & Stats */}
        <div className="flex-1 space-y-8">
          <div className="flex justify-between items-start">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-green-50 text-green-600 border border-green-100">
              جاري
            </span>
            <div className="text-right">
              <h1 className="text-2xl font-bold text-gray-900 mb-2">مشروع فلل النرجس</h1>
              <div className="flex items-center justify-start gap-3 text-sm text-gray-500">
                <span className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  حي النرجس، الرياض
                </span>
                <a href="#" className="text-blue-500 hover:underline">موقع المشروع</a>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-y-6 text-right">
            <div>
              <div className="text-xs text-gray-400 mb-1">مدير المشروع</div>
              <div className="flex items-center justify-start gap-2 font-medium">
                <div className="w-6 h-6 rounded-full bg-gray-100 text-[10px] flex items-center justify-center font-bold text-gray-600">أ</div>
                أحمد القحطاني
              </div>
            </div>
            <div>
              <div className="text-xs text-gray-400 mb-1">تاريخ البدء</div>
              <div className="font-bold text-gray-900">2024-05-01</div>
            </div>
            
            <div>
              <div className="text-xs text-gray-400 mb-1">المنفذ</div>
              <div className="font-medium text-gray-900">منتهي</div>
            </div>
            <div>
              <div className="text-xs text-gray-400 mb-1">تاريخ التسليم المتوقع</div>
              <div className="font-bold text-gray-900">2024-11-01</div>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-4 text-right pt-4 border-t border-gray-50">
            <div>
              <div className="text-xs text-gray-400 mb-1">ميزانية المشروع</div>
              <div className="font-bold text-xl text-gray-900">8,250,000 ر.س</div>
            </div>
            <div>
              <div className="text-xs text-gray-400 mb-1">الدفعات المستلمة</div>
              <div className="font-bold text-xl text-gray-900">5,362,500 ر.س</div>
            </div>
            <div>
              <div className="text-xs text-gray-400 mb-1">السيولة المتوفرة</div>
              <div className="font-bold text-xl text-green-600">0 ر.س</div>
            </div>
            <div>
              <div className="text-xs text-gray-400 mb-1">نسبة الإنجاز</div>
              <div className="font-bold text-xl text-gray-900">24%</div>
            </div>
          </div>
        </div>

        {/* Project Image Placeholder */}
        <div className="lg:w-80 w-full bg-gray-50 rounded-xl border border-gray-100 flex flex-col items-center justify-center relative min-h-[300px]">
          <ImageIcon className="w-12 h-12 text-gray-300 mb-2" strokeWidth={1} />
          <span className="text-sm text-gray-400">لا توجد صورة</span>
          <div className="absolute bottom-4 left-4 bg-gray-900/40 backdrop-blur text-white text-xs px-3 py-1 rounded-full font-medium">
            1 / 1
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200">
        <Tab active={activeTab === "tracking"} onClick={() => setActiveTab("tracking")}>متابعة المشروع</Tab>
        <Tab active={activeTab === "timeline"} onClick={() => setActiveTab("timeline")}>الجدول الزمني</Tab>
        <Tab active={activeTab === "budget"} onClick={() => setActiveTab("budget")}>الميزانية</Tab>
        <Tab active={activeTab === "documents"} onClick={() => setActiveTab("documents")}>المستندات</Tab>
        <Tab active={activeTab === "reports"} onClick={() => setActiveTab("reports")}>التقارير</Tab>
        <Tab active={activeTab === "activity"} onClick={() => setActiveTab("activity")}>النشاط</Tab>
      </div>

      {/* Tab Contents */}
      {activeTab === "tracking" && <TrackingTab />}
      {activeTab === "timeline" && <TimelineTab />}
      {activeTab === "budget" && <BudgetTab />}
      {activeTab === "documents" && <DocumentsTab />}
      {activeTab === "reports" && <ReportsTab />}
      {activeTab === "activity" && <ActivityTab />}
    </div>
  );
}

function Tab({ children, active, onClick }: { children: React.ReactNode, active?: boolean, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "px-6 py-4 text-sm font-bold border-b-2 transition-colors",
        active 
          ? "border-gray-900 text-gray-900" 
          : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
      )}
    >
      {children}
    </button>
  );
}

// --------------------------------------------------------------------------------
// 1. Tracking Tab
// --------------------------------------------------------------------------------
function TrackingTab() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center bg-white rounded-lg p-1 border border-gray-100 shadow-sm">
          <button className="px-4 py-1.5 text-sm font-bold flex items-center gap-2 bg-gray-50 rounded-md text-gray-900"><List className="w-4 h-4" /> قائمة</button>
          <button className="px-4 py-1.5 text-sm font-medium flex items-center gap-2 text-gray-500 hover:bg-gray-50 rounded-md"><CalendarDays className="w-4 h-4" /> شهري</button>
          <button className="px-4 py-1.5 text-sm font-medium flex items-center gap-2 text-gray-500 hover:bg-gray-50 rounded-md"><Calendar className="w-4 h-4" /> سنوي</button>
        </div>
        
        <button className="bg-green-600 hover:bg-green-700 text-white px-5 py-2.5 rounded-xl font-medium text-sm flex items-center gap-2 transition-colors">
          <Plus className="w-5 h-5" />
          مرحلة جديدة
        </button>
      </div>

      <div className="space-y-4">
        <PhaseCard title="مرحلة الحفر والردم" weight={5} progress={100} tasks="3/3 مهام" color="bg-blue-500" />
        <PhaseCard title="مرحلة القواعد" weight={10} progress={100} tasks="3/3 مهام" color="bg-purple-500" expanded={true} />
      </div>
    </div>
  );
}

function PhaseCard({ title, weight, progress, tasks, color, expanded = false }: { title: string, weight: number, progress: number, tasks: string, color: string, expanded?: boolean }) {
  return (
    <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm flex flex-col">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        
        {/* Right Side */}
        <div className="flex items-center gap-3">
          <div className={cn("w-3 h-3 rounded", color)}></div>
          <h3 className="font-bold text-gray-900">{title}</h3>
          <button className="text-gray-400 hover:text-gray-600">
            <svg className={cn("w-4 h-4 transition-transform", expanded ? "rotate-180" : "")} fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          <span className="text-xs text-gray-400 mr-2">الوزن: {weight}%</span>
        </div>

        {/* Left Side */}
        <div className="flex items-center gap-4 text-sm justify-end">
          <span className="font-bold text-gray-900 text-xs">{progress}%</span>
          <div className="w-32 sm:w-48 h-1.5 bg-gray-100 rounded-full overflow-hidden">
            <div className="h-full bg-gray-400" style={{ width: `${progress}%` }}></div>
          </div>
          <span className="text-xs text-gray-500">{tasks}</span>
        </div>

      </div>

      {expanded && (
        <div className="pt-4 border-t border-gray-50 mt-4 space-y-3">
          <div className="flex items-center justify-between pr-8">
            <div className="flex items-center gap-3 text-sm">
              <div className="w-5 h-5 rounded bg-green-500 flex items-center justify-center text-white">
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <span className="text-gray-400 line-through">صب القواعد</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// --------------------------------------------------------------------------------
// 2. Timeline Tab
// --------------------------------------------------------------------------------
function TimelineTab() {
  const months = ["مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر", "يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو"];
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="p-4 border-b border-gray-100 flex items-center justify-between">
        <div className="flex gap-2">
          <button className="w-8 h-8 rounded border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-50"><List className="w-4 h-4" /></button>
          <button className="w-8 h-8 rounded border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-50"><CalendarDays className="w-4 h-4" /></button>
        </div>
        <div className="flex bg-gray-50 p-1 rounded-lg border border-gray-100">
          <button className="px-4 py-1 text-sm font-bold bg-[#111827] text-white rounded shadow-sm">شهري</button>
          <button className="px-4 py-1 text-sm font-medium text-gray-500 hover:text-gray-700">سنوي</button>
        </div>
      </div>
      <div className="overflow-x-auto pb-8">
        <table className="w-full text-right text-xs">
          <thead>
            <tr className="border-b border-gray-100 bg-gray-50/50">
              <th className="py-3 px-4 font-bold text-gray-900 border-l border-gray-100 min-w-[150px]">المرحلة</th>
              {months.map((m, i) => <th key={i} className="py-3 px-2 font-medium text-gray-500 text-center border-l border-gray-100 min-w-[60px]">{m}</th>)}
            </tr>
          </thead>
          <tbody>
            {["مرحلة الحفر والردم", "مرحلة القواعد", "مرحلة الميدات", "مرحلة الأعمدة", "مرحلة الأسقف", "مرحلة التشطيبات"].map((phase, i) => (
              <tr key={i} className="border-b border-gray-50 group hover:bg-gray-50/30">
                <td className="py-3 px-4 font-bold text-gray-900 border-l border-gray-100">{phase}</td>
                <td colSpan={months.length} className="relative p-0 border-l border-gray-100 h-10">
                  {/* Mock Gantt Bar */}
                  {i === 2 || i === 3 || i === 4 ? (
                    <div className="absolute top-1/2 -translate-y-1/2 right-0 left-[20%] h-4 bg-red-100 overflow-hidden opacity-50 flex" style={{ width: '100%' }}>
                      <div className="w-full h-full" style={{ backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 5px, rgba(255,0,0,0.2) 5px, rgba(255,0,0,0.2) 10px)' }}></div>
                    </div>
                  ) : i === 5 ? (
                    <div className="absolute top-1/2 -translate-y-1/2 right-0 w-[40%] h-4 bg-cyan-400 flex items-center pr-2">
                       <span className="text-[10px] text-white font-bold"></span>
                    </div>
                  ) : null}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// --------------------------------------------------------------------------------
// 3. Budget Tab
// --------------------------------------------------------------------------------
function BudgetTab() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm col-span-1 lg:col-span-1 text-center border-b-4 border-b-green-500">
          <div className="text-sm font-bold text-green-600 mb-2">السيولة المتبقية</div>
          <div className="text-3xl font-bold text-green-600">1,775,000 ر.س</div>
        </div>
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm col-span-1 lg:col-span-1 text-center">
          <div className="text-sm text-gray-400 mb-2">الدفعات المستلمة</div>
          <div className="text-3xl font-bold text-gray-900">5,362,500 ر.س</div>
        </div>
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm col-span-1 lg:col-span-1 text-center">
          <div className="text-sm text-gray-400 mb-2">ميزانية المشروع</div>
          <div className="text-3xl font-bold text-gray-900">8,250,000 ر.س</div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex items-center justify-between">
          <h2 className="text-lg font-bold text-gray-900">تفاصيل الميزانية</h2>
          <div className="flex gap-2">
            <button className="w-10 h-10 rounded-lg border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-50"><Clock className="w-5 h-5" /></button>
            <button className="px-4 h-10 rounded-lg border border-gray-200 flex items-center gap-2 text-gray-600 text-sm font-medium hover:bg-gray-50">
              <Download className="w-4 h-4" /> تصدير
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-right text-sm">
            <thead className="text-gray-400 bg-gray-50/50 border-b border-gray-100">
              <tr>
                <th className="py-4 px-6 font-medium w-16">#</th>
                <th className="py-4 px-6 font-medium">البند</th>
                <th className="py-4 px-6 font-medium">الميزانية المحددة</th>
                <th className="py-4 px-6 font-medium">الصرف الفعلي</th>
                <th className="py-4 px-6 font-medium">الصرف المتبقي</th>
                <th className="py-4 px-6 font-medium">الإجمالي</th>
                <th className="py-4 px-6 font-medium">الفرق</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              <BudgetRow num="1" name="مرحلة التصميم والدراسات" budget="600,000" actual="520,000" remaining="80,000" total="600,000" diff="+0" />
              <BudgetRow num="2" name="الأعمال التمهيدية" budget="800,000" actual="950,000" remaining="0" total="950,000" diff="-150,000" isNegative />
              <BudgetRow num="3" name="الأعمال الإنشائية" budget="4,000,000" actual="3,100,000" remaining="900,000" total="4,000,000" diff="+0" />
              <BudgetRow num="4" name="أعمال الكهرباء" budget="900,000" actual="620,000" remaining="280,000" total="900,000" diff="+0" />
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function BudgetRow({ num, name, budget, actual, remaining, total, diff, isNegative = false }: { num: string, name: string, budget: string, actual: string, remaining: string, total: string, diff: string, isNegative?: boolean }) {
  return (
    <tr className="hover:bg-gray-50/50">
      <td className="py-4 px-6 text-gray-500 font-medium">{num}</td>
      <td className="py-4 px-6 font-bold text-gray-900">{name}</td>
      <td className="py-4 px-6 text-gray-500">{budget} ر.س</td>
      <td className="py-4 px-6 text-gray-500">{actual} ر.س</td>
      <td className="py-4 px-6 text-gray-500">{remaining} ر.س</td>
      <td className="py-4 px-6 font-bold text-gray-900">{total} ر.س</td>
      <td className="py-4 px-6">
        <span className={cn("text-xs font-bold", isNegative ? "text-red-500 bg-red-50 px-2 py-1 rounded" : "text-green-500")}>
          {diff} ر.س
        </span>
      </td>
    </tr>
  );
}

// --------------------------------------------------------------------------------
// 4. Documents Tab
// --------------------------------------------------------------------------------
function DocumentsTab() {
  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-blue-50/30">
          <div className="flex items-center gap-3">
            <Folder className="w-6 h-6 text-blue-500 fill-blue-500" />
            <h3 className="font-bold text-gray-900">ملفات التصميم للمشروع</h3>
            <span className="w-5 h-5 rounded-full bg-gray-100 flex items-center justify-center text-xs font-bold text-gray-500">4</span>
          </div>
          <button className="px-4 py-2 text-sm font-medium text-gray-600 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 flex items-center gap-2">
            <Upload className="w-4 h-4" /> رفع ملف
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-right text-sm">
            <thead className="text-gray-400 bg-white border-b border-gray-100">
              <tr>
                <th className="py-4 px-6 font-medium">الاسم</th>
                <th className="py-4 px-6 font-medium text-center">النوع</th>
                <th className="py-4 px-6 font-medium text-center">الحجم</th>
                <th className="py-4 px-6 font-medium text-center">تاريخ الإضافة</th>
                <th className="py-4 px-6 font-medium">أضيف بواسطة</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              <DocRow name="المخطط المعماري - نسخة نهائية pdf" type="PDF" size="24.5 MB" date="2024-07-09" user="أحمد القحطاني" />
              <DocRow name="المخطط الإنشائي - A1.dwg" type="DWG" size="18.2 MB" date="2024-07-09" user="سعود العتيبي" />
              <DocRow name="مخطط الكهرباء - نسخة 02.pdf" type="PDF" size="9.8 MB" date="2024-07-09" user="محمد السبيعي" />
              <DocRow name="مخطط الميكانيكا - HVAC.rvt" type="RVT" size="32.1 MB" date="2024-07-09" user="سعود العتيبي" />
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Folder className="w-6 h-6 text-blue-500" />
            <h3 className="font-bold text-gray-900">العقود والمستندات</h3>
            <span className="w-5 h-5 rounded-full bg-gray-100 flex items-center justify-center text-xs font-bold text-gray-500">3</span>
          </div>
          <button className="px-4 py-2 text-sm font-medium text-gray-600 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 flex items-center gap-2">
            <Upload className="w-4 h-4" /> رفع ملف
          </button>
        </div>
      </div>
    </div>
  );
}

function DocRow({ name, type, size, date, user }: { name: string, type: string, size: string, date: string, user: string }) {
  return (
    <tr className="hover:bg-gray-50/50">
      <td className="py-4 px-6">
        <div className="flex items-center gap-3 font-medium text-gray-900">
          <FileText className="w-5 h-5 text-blue-400" />
          {name}
        </div>
      </td>
      <td className="py-4 px-6 text-center">
        <span className="text-xs font-bold bg-gray-100 text-gray-600 px-2 py-1 rounded">{type}</span>
      </td>
      <td className="py-4 px-6 text-center text-gray-500 font-medium" dir="ltr">{size}</td>
      <td className="py-4 px-6 text-center text-gray-500" dir="ltr">{date}</td>
      <td className="py-4 px-6 text-gray-500">{user}</td>
    </tr>
  );
}

// --------------------------------------------------------------------------------
// 5. Reports Tab
// --------------------------------------------------------------------------------
function ReportsTab() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex flex-col items-center text-center gap-4 hover:border-gray-200 transition-colors">
          <div className="w-16 h-16 rounded-full bg-blue-50 flex items-center justify-center text-blue-500">
            <DollarSign className="w-8 h-8" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-1">إنشاء تقرير مالي</h3>
            <p className="text-xs text-gray-500">تقرير مالي شامل للمشروع يتضمن الميزانية والمنصرفات</p>
          </div>
          <button className="w-full mt-2 py-3 rounded-xl bg-[#111827] text-white font-medium text-sm hover:bg-gray-800 transition-colors">إنشاء التقرير</button>
        </div>
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex flex-col items-center text-center gap-4 hover:border-gray-200 transition-colors">
          <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center text-green-500">
            <BarChart2 className="w-8 h-8" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-1">إنشاء تقرير إنجاز</h3>
            <p className="text-xs text-gray-500">تقرير نسبة تقدم المشروع والمراحل والمهام المكتملة</p>
          </div>
          <button className="w-full mt-2 py-3 rounded-xl bg-[#111827] text-white font-medium text-sm hover:bg-gray-800 transition-colors">إنشاء التقرير</button>
        </div>
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex flex-col items-center text-center gap-4 hover:border-gray-200 transition-colors">
          <div className="w-16 h-16 rounded-full bg-purple-50 flex items-center justify-center text-purple-500">
            <FileText className="w-8 h-8" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-1">تقرير شامل</h3>
            <p className="text-xs text-gray-500">تقرير شامل مالي وإنجاز ومستندات المشروع</p>
          </div>
          <button className="w-full mt-2 py-3 rounded-xl bg-[#111827] text-white font-medium text-sm hover:bg-gray-800 transition-colors">إنشاء التقرير</button>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-lg font-bold text-gray-900">التقارير الصادرة</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-right text-sm">
            <thead className="text-gray-400 bg-gray-50/50 border-b border-gray-100">
              <tr>
                <th className="py-4 px-6 font-medium">اسم التقرير</th>
                <th className="py-4 px-6 font-medium">النوع</th>
                <th className="py-4 px-6 font-medium">تاريخ الإصدار</th>
                <th className="py-4 px-6 font-medium">تحميل</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td colSpan={4} className="py-12 text-center text-gray-400">لا توجد تقارير صادرة بعد</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// --------------------------------------------------------------------------------
// 6. Activity Tab
// --------------------------------------------------------------------------------
function ActivityTab() {
  return (
    <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
      <h2 className="text-lg font-bold text-gray-900 mb-8">سجل الأنشطة</h2>
      <div className="space-y-6">
        <div className="flex gap-4">
          <div className="w-10 h-10 rounded-full bg-gray-50 border border-gray-100 flex items-center justify-center text-sm font-bold text-gray-600 flex-shrink-0">
            أ
          </div>
          <div>
            <p className="text-sm font-bold text-gray-900 mb-1">أحمد الشمري <span className="font-normal text-gray-500">تم رفع صور الموقع لمشروع الاستراحة</span></p>
            <p className="text-xs text-gray-400">منذ 21 ساعة تقريباً</p>
          </div>
        </div>
      </div>
    </div>
  );
}
