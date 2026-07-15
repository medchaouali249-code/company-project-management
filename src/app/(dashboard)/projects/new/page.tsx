"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Building2, MapPin, User, Calendar, DollarSign, FileText,
  Upload, ChevronLeft, Plus, X, Phone, Mail, Globe, ArrowRight
} from "lucide-react";
import { cn } from "@/lib/utils";

const statusOptions = ["جاري", "متأخر", "مكتمل", "معلق", "مخطط"];
const projectTypeOptions = ["سكني", "تجاري", "صناعي", "بنية تحتية", "تشطيب", "ترميم"];
const currencyOptions = ["ر.س", "د.إ", "د.ك"];

export default function NewProjectPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 4;

  const [form, setForm] = useState({
    // Step 1 - Basic Info
    name: "",
    projectType: "",
    status: "جاري",
    description: "",
    location: "",
    address: "",
    website: "",

    // Step 2 - Team & Client
    clientName: "",
    clientPhone: "",
    clientEmail: "",
    projectManager: "",
    contractor: "",
    consultant: "",

    // Step 3 - Timeline & Budget
    startDate: "",
    expectedEndDate: "",
    budget: "",
    currency: "ر.س",
    paidAmount: "",

    // Step 4 - Phases
    phases: [
      { name: "مرحلة الحفر والردم", weight: 5, color: "#3B82F6" },
      { name: "مرحلة القواعد", weight: 10, color: "#8B5CF6" },
    ],
  });

  const updateForm = (key: string, value: string) => {
    setForm(prev => ({ ...prev, [key]: value }));
  };

  const addPhase = () => {
    setForm(prev => ({
      ...prev,
      phases: [...prev.phases, { name: "", weight: 10, color: "#10B981" }]
    }));
  };

  const removePhase = (index: number) => {
    setForm(prev => ({
      ...prev,
      phases: prev.phases.filter((_, i) => i !== index)
    }));
  };

  const updatePhase = (index: number, key: string, value: string | number) => {
    setForm(prev => ({
      ...prev,
      phases: prev.phases.map((p, i) => i === index ? { ...p, [key]: value } : p)
    }));
  };

  const steps = [
    { num: 1, label: "المعلومات الأساسية", icon: Building2 },
    { num: 2, label: "الفريق والعميل", icon: User },
    { num: 3, label: "الجدول الزمني والميزانية", icon: DollarSign },
    { num: 4, label: "المراحل", icon: FileText },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => router.push("/projects")}
          className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700 transition-colors"
        >
          <ArrowRight className="w-4 h-4" />
          العودة للمشاريع
        </button>
        <div className="text-right">
          <h1 className="text-2xl font-bold text-gray-900">إضافة مشروع جديد</h1>
          <p className="text-sm text-gray-500 mt-1">أدخل تفاصيل المشروع الجديد</p>
        </div>
      </div>

      {/* Steps Indicator */}
      <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
        <div className="flex items-center justify-between relative">
          <div className="absolute top-5 right-0 left-0 h-0.5 bg-gray-100 z-0" />
          {steps.map((step, i) => {
            const Icon = step.icon;
            const isActive = currentStep === step.num;
            const isDone = currentStep > step.num;
            return (
              <button
                key={step.num}
                onClick={() => setCurrentStep(step.num)}
                className="flex flex-col items-center gap-2 relative z-10"
              >
                <div className={cn(
                  "w-10 h-10 rounded-full flex items-center justify-center transition-all border-2",
                  isDone ? "bg-green-500 border-green-500 text-white" :
                  isActive ? "bg-[#111827] border-[#111827] text-white" :
                  "bg-white border-gray-200 text-gray-400"
                )}>
                  {isDone ? (
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                  ) : (
                    <Icon className="w-5 h-5" />
                  )}
                </div>
                <span className={cn(
                  "text-xs font-bold hidden sm:block",
                  isActive ? "text-gray-900" : isDone ? "text-green-600" : "text-gray-400"
                )}>
                  {step.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Form Body */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        
        {/* Step 1 - Basic Info */}
        {currentStep === 1 && (
          <div className="p-8 space-y-6">
            <SectionTitle icon={Building2} title="المعلومات الأساسية للمشروع" />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="sm:col-span-2">
                <FormLabel>اسم المشروع *</FormLabel>
                <input
                  type="text"
                  placeholder="مثال: مشروع فلل النرجس"
                  value={form.name}
                  onChange={e => updateForm("name", e.target.value)}
                  className={inputCls}
                  dir="rtl"
                />
              </div>

              <div>
                <FormLabel>نوع المشروع *</FormLabel>
                <select value={form.projectType} onChange={e => updateForm("projectType", e.target.value)} className={inputCls} dir="rtl">
                  <option value="">اختر نوع المشروع</option>
                  {projectTypeOptions.map(o => <option key={o}>{o}</option>)}
                </select>
              </div>

              <div>
                <FormLabel>حالة المشروع</FormLabel>
                <select value={form.status} onChange={e => updateForm("status", e.target.value)} className={inputCls} dir="rtl">
                  {statusOptions.map(o => <option key={o}>{o}</option>)}
                </select>
              </div>

              <div className="sm:col-span-2">
                <FormLabel>وصف المشروع</FormLabel>
                <textarea
                  rows={3}
                  placeholder="وصف مختصر للمشروع وأهدافه..."
                  value={form.description}
                  onChange={e => updateForm("description", e.target.value)}
                  className={cn(inputCls, "resize-none")}
                  dir="rtl"
                />
              </div>

              <div>
                <FormLabel icon={MapPin}>الحي / المنطقة</FormLabel>
                <input
                  type="text"
                  placeholder="حي النرجس، الرياض"
                  value={form.location}
                  onChange={e => updateForm("location", e.target.value)}
                  className={inputCls}
                  dir="rtl"
                />
              </div>

              <div>
                <FormLabel icon={Globe}>رابط موقع المشروع</FormLabel>
                <input
                  type="url"
                  placeholder="https://maps.google.com/..."
                  value={form.website}
                  onChange={e => updateForm("website", e.target.value)}
                  className={inputCls}
                  dir="ltr"
                />
              </div>

              <div className="sm:col-span-2">
                <FormLabel>العنوان التفصيلي</FormLabel>
                <input
                  type="text"
                  placeholder="الشارع، البلد، المدينة"
                  value={form.address}
                  onChange={e => updateForm("address", e.target.value)}
                  className={inputCls}
                  dir="rtl"
                />
              </div>
            </div>

            {/* Image Upload */}
            <div>
              <FormLabel icon={Upload}>صور المشروع</FormLabel>
              <div className="border-2 border-dashed border-gray-200 rounded-xl p-8 text-center hover:border-gray-300 transition-colors cursor-pointer group">
                <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:bg-gray-100 transition-colors">
                  <Upload className="w-6 h-6 text-gray-400" />
                </div>
                <p className="text-sm font-medium text-gray-700 mb-1">اسحب الصور هنا أو انقر للرفع</p>
                <p className="text-xs text-gray-400">PNG، JPG، WEBP — حجم أقصى 10MB</p>
              </div>
            </div>
          </div>
        )}

        {/* Step 2 - Team & Client */}
        {currentStep === 2 && (
          <div className="p-8 space-y-8">
            <SectionTitle icon={User} title="بيانات العميل" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="sm:col-span-2">
                <FormLabel>اسم العميل / الجهة *</FormLabel>
                <input
                  type="text"
                  placeholder="اسم صاحب المشروع أو الشركة"
                  value={form.clientName}
                  onChange={e => updateForm("clientName", e.target.value)}
                  className={inputCls}
                  dir="rtl"
                />
              </div>
              <div>
                <FormLabel icon={Phone}>رقم الجوال</FormLabel>
                <input
                  type="tel"
                  placeholder="05xxxxxxxx"
                  value={form.clientPhone}
                  onChange={e => updateForm("clientPhone", e.target.value)}
                  className={inputCls}
                  dir="ltr"
                />
              </div>
              <div>
                <FormLabel icon={Mail}>البريد الإلكتروني</FormLabel>
                <input
                  type="email"
                  placeholder="client@example.com"
                  value={form.clientEmail}
                  onChange={e => updateForm("clientEmail", e.target.value)}
                  className={inputCls}
                  dir="ltr"
                />
              </div>
            </div>

            <div className="border-t border-gray-50 pt-6">
              <SectionTitle icon={User} title="الفريق المسؤول" />
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-6">
                <div>
                  <FormLabel>مدير المشروع *</FormLabel>
                  <input
                    type="text"
                    placeholder="اسم مدير المشروع"
                    value={form.projectManager}
                    onChange={e => updateForm("projectManager", e.target.value)}
                    className={inputCls}
                    dir="rtl"
                  />
                </div>
                <div>
                  <FormLabel>المقاول المنفذ</FormLabel>
                  <input
                    type="text"
                    placeholder="اسم شركة المقاولات"
                    value={form.contractor}
                    onChange={e => updateForm("contractor", e.target.value)}
                    className={inputCls}
                    dir="rtl"
                  />
                </div>
                <div>
                  <FormLabel>الاستشاري</FormLabel>
                  <input
                    type="text"
                    placeholder="اسم مكتب الاستشارات"
                    value={form.consultant}
                    onChange={e => updateForm("consultant", e.target.value)}
                    className={inputCls}
                    dir="rtl"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 3 - Timeline & Budget */}
        {currentStep === 3 && (
          <div className="p-8 space-y-8">
            <SectionTitle icon={Calendar} title="الجدول الزمني" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <FormLabel icon={Calendar}>تاريخ البدء *</FormLabel>
                <input
                  type="date"
                  value={form.startDate}
                  onChange={e => updateForm("startDate", e.target.value)}
                  className={inputCls}
                  dir="ltr"
                />
              </div>
              <div>
                <FormLabel icon={Calendar}>تاريخ التسليم المتوقع *</FormLabel>
                <input
                  type="date"
                  value={form.expectedEndDate}
                  onChange={e => updateForm("expectedEndDate", e.target.value)}
                  className={inputCls}
                  dir="ltr"
                />
              </div>
            </div>

            <div className="border-t border-gray-50 pt-6">
              <SectionTitle icon={DollarSign} title="الميزانية والمالية" />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-6">
                <div>
                  <FormLabel>ميزانية المشروع الإجمالية *</FormLabel>
                  <div className="flex gap-2">
                    <select
                      value={form.currency}
                      onChange={e => updateForm("currency", e.target.value)}
                      className="w-24 bg-gray-50 border border-gray-200 text-gray-900 py-3 px-3 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500/20 text-center"
                    >
                      {currencyOptions.map(c => <option key={c}>{c}</option>)}
                    </select>
                    <input
                      type="number"
                      placeholder="0"
                      value={form.budget}
                      onChange={e => updateForm("budget", e.target.value)}
                      className={cn(inputCls, "flex-1")}
                      dir="ltr"
                    />
                  </div>
                </div>
                <div>
                  <FormLabel>الدفعات المستلمة</FormLabel>
                  <div className="flex gap-2">
                    <span className="w-24 bg-gray-50 border border-gray-200 text-gray-500 py-3 px-3 rounded-xl text-sm text-center flex items-center justify-center">
                      {form.currency}
                    </span>
                    <input
                      type="number"
                      placeholder="0"
                      value={form.paidAmount}
                      onChange={e => updateForm("paidAmount", e.target.value)}
                      className={cn(inputCls, "flex-1")}
                      dir="ltr"
                    />
                  </div>
                </div>
              </div>

              {/* Financial Summary Card */}
              {form.budget && (
                <div className="mt-6 grid grid-cols-3 gap-4">
                  <div className="bg-gray-50 rounded-xl p-4 text-center">
                    <div className="text-xs text-gray-400 mb-1">ميزانية المشروع</div>
                    <div className="font-bold text-gray-900">{Number(form.budget).toLocaleString()} {form.currency}</div>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-4 text-center">
                    <div className="text-xs text-gray-400 mb-1">المستلم</div>
                    <div className="font-bold text-gray-900">{Number(form.paidAmount || 0).toLocaleString()} {form.currency}</div>
                  </div>
                  <div className="bg-green-50 rounded-xl p-4 text-center">
                    <div className="text-xs text-green-600 mb-1">المتبقي</div>
                    <div className="font-bold text-green-600">
                      {(Number(form.budget) - Number(form.paidAmount || 0)).toLocaleString()} {form.currency}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Step 4 - Phases */}
        {currentStep === 4 && (
          <div className="p-8 space-y-6">
            <div className="flex items-center justify-between">
              <button
                onClick={addPhase}
                className="flex items-center gap-2 text-sm font-medium text-green-600 hover:text-green-700 bg-green-50 hover:bg-green-100 px-4 py-2 rounded-xl transition-colors"
              >
                <Plus className="w-4 h-4" />
                إضافة مرحلة
              </button>
              <SectionTitle icon={FileText} title="مراحل المشروع" />
            </div>

            <p className="text-sm text-gray-400 text-right">حدد مراحل المشروع وأوزانها النسبية (يجب أن يكون المجموع 100%)</p>

            {/* Weight Total */}
            <div className="flex items-center justify-between bg-gray-50 rounded-xl px-4 py-3">
              <div className={cn(
                "text-sm font-bold",
                form.phases.reduce((s, p) => s + Number(p.weight), 0) === 100 ? "text-green-600" : "text-orange-500"
              )}>
                {form.phases.reduce((s, p) => s + Number(p.weight), 0) === 100
                  ? "✓ المجموع: 100%"
                  : `المجموع: ${form.phases.reduce((s, p) => s + Number(p.weight), 0)}% (يجب أن يكون 100%)`}
              </div>
              <span className="text-sm text-gray-500">مجموع الأوزان</span>
            </div>

            <div className="space-y-3">
              {form.phases.map((phase, i) => (
                <div key={i} className="flex items-center gap-4 bg-gray-50 rounded-xl p-4 group">
                  <button
                    onClick={() => removePhase(i)}
                    className="text-gray-300 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100 flex-shrink-0"
                  >
                    <X className="w-4 h-4" />
                  </button>

                  <div className="flex items-center gap-2 flex-shrink-0">
                    <input
                      type="color"
                      value={phase.color}
                      onChange={e => updatePhase(i, "color", e.target.value)}
                      className="w-8 h-8 rounded cursor-pointer border-0 bg-transparent"
                    />
                  </div>

                  <div className="flex-1">
                    <input
                      type="text"
                      placeholder="اسم المرحلة"
                      value={phase.name}
                      onChange={e => updatePhase(i, "name", e.target.value)}
                      className="w-full bg-white border border-gray-200 text-gray-900 py-2 px-3 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500/20"
                      dir="rtl"
                    />
                  </div>

                  <div className="flex items-center gap-2 flex-shrink-0">
                    <span className="text-xs text-gray-400">الوزن</span>
                    <input
                      type="number"
                      min={1}
                      max={100}
                      value={phase.weight}
                      onChange={e => updatePhase(i, "weight", Number(e.target.value))}
                      className="w-16 bg-white border border-gray-200 text-gray-900 py-2 px-2 rounded-lg text-sm text-center focus:outline-none focus:ring-2 focus:ring-green-500/20"
                    />
                    <span className="text-xs text-gray-400">%</span>
                  </div>
                </div>
              ))}
            </div>

            {form.phases.length === 0 && (
              <div className="text-center py-12 text-gray-400">
                <FileText className="w-10 h-10 mx-auto mb-3 opacity-30" />
                <p className="text-sm">لا توجد مراحل بعد. أضف مرحلة للبدء.</p>
              </div>
            )}
          </div>
        )}

        {/* Footer Navigation */}
        <div className="px-8 py-5 border-t border-gray-100 bg-gray-50/50 flex items-center justify-between">
          <button
            onClick={() => router.push("/projects")}
            className="text-sm text-gray-500 hover:text-gray-700 font-medium px-4 py-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            إلغاء
          </button>

          <div className="flex gap-3">
            {currentStep > 1 && (
              <button
                onClick={() => setCurrentStep(s => s - 1)}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium text-gray-700 bg-white border border-gray-200 hover:bg-gray-50 transition-colors"
              >
                <ChevronLeft className="w-4 h-4 rotate-180" />
                السابق
              </button>
            )}

            {currentStep < totalSteps ? (
              <button
                onClick={() => setCurrentStep(s => s + 1)}
                className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold text-white bg-[#111827] hover:bg-gray-800 transition-colors"
              >
                التالي
                <ChevronLeft className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={() => router.push("/projects")}
                className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold text-white bg-green-600 hover:bg-green-700 transition-colors"
              >
                <Plus className="w-4 h-4" />
                حفظ المشروع
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Helpers ────────────────────────────────────────────────────────────────────

const inputCls =
  "w-full bg-gray-50 border border-gray-200 text-gray-900 py-3 px-4 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-400 transition-colors placeholder:text-gray-400";

function FormLabel({ children, icon: Icon }: { children: React.ReactNode; icon?: React.ElementType }) {
  return (
    <label className="flex items-center justify-end gap-1.5 text-sm font-bold text-gray-700 mb-2">
      {children}
      {Icon && <Icon className="w-3.5 h-3.5 text-gray-400" />}
    </label>
  );
}

function SectionTitle({ icon: Icon, title }: { icon: React.ElementType; title: string }) {
  return (
    <div className="flex items-center justify-end gap-3">
      <h2 className="text-lg font-bold text-gray-900">{title}</h2>
      <div className="w-9 h-9 bg-gray-100 rounded-xl flex items-center justify-center text-gray-600">
        <Icon className="w-5 h-5" />
      </div>
    </div>
  );
}
