"use client";

import Link from "next/link";
import { handleDummyAction, handleFormPreview } from "@/components/componentFunctions";

type Action = {
  label: string;
  href?: string;
  icon: string;
  primary?: boolean;
};

type Metric = {
  label: string;
  value: string;
  note: string;
  icon: string;
  tone?: "default" | "success" | "warning" | "danger";
};

type TableSection = {
  title: string;
  description?: string;
  columns: string[];
  rows: string[][];
};

type Field = {
  label: string;
  placeholder: string;
  icon: string;
  options?: string[];
};

type DashboardSubPageProps = {
  eyebrow: string;
  title: string;
  description: string;
  backHref: string;
  backLabel: string;
  actions?: Action[];
  metrics?: Metric[];
  table?: TableSection;
  fields?: Field[];
  sideTitle?: string;
  sideItems?: string[];
};

const toneClasses = {
  default: "text-slate-900",
  success: "text-emerald-600",
  warning: "text-amber-600",
  danger: "text-rose-600",
};

export default function DashboardSubPage({
  eyebrow,
  title,
  description,
  backHref,
  backLabel,
  actions = [],
  metrics = [],
  table,
  fields = [],
  sideTitle = "Workflow Preview",
  sideItems = ["Draft entry", "Review details", "Ready for backend connection"],
}: DashboardSubPageProps) {
  return (
    <div className="min-h-screen bg-slate-50/50 text-slate-900 font-sans antialiased">
      <main className="p-8 max-w-7xl mx-auto">
        <div className="mb-8 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div>
            <Link
              href={backHref}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900 transition-colors mb-3"
            >
              <span className="material-symbols-outlined text-[17px]">
                arrow_back
              </span>
              {backLabel}
            </Link>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
              {eyebrow}
            </p>
            <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
              {title}
            </h1>
            <p className="text-sm text-slate-500 mt-1 max-w-2xl">
              {description}
            </p>
          </div>

          {actions.length > 0 && (
            <div className="flex flex-wrap gap-3 w-full lg:w-auto">
              {actions.map((action) => {
                const className = action.primary
                  ? "flex-1 sm:flex-none bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium px-4 py-2.5 rounded-lg flex items-center justify-center gap-2 shadow-sm transition-all duration-150"
                  : "flex-1 sm:flex-none border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-sm font-medium px-4 py-2.5 rounded-lg flex items-center justify-center gap-2 shadow-sm transition-all duration-150";

                const content = (
                  <>
                    <span className="material-symbols-outlined text-[18px]">
                      {action.icon}
                    </span>
                    {action.label}
                  </>
                );

                return action.href ? (
                  <Link key={action.label} href={action.href} className={className}>
                    {content}
                  </Link>
                ) : (
                  <button key={action.label} type="button" onClick={() => handleDummyAction(action.label, { section: eyebrow })} className={className}>
                    {content}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {metrics.length > 0 && (
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {metrics.map((metric) => (
              <div
                key={metric.label}
                className="bg-white rounded-xl border border-slate-200/80 p-6 shadow-sm flex flex-col justify-between"
              >
                <div className="flex justify-between items-start mb-4">
                  <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">
                    {metric.label}
                  </p>
                  <span className="material-symbols-outlined text-slate-400 text-[20px]">
                    {metric.icon}
                  </span>
                </div>
                <div>
                  <h2
                    className={`text-2xl font-bold tracking-tight ${
                      toneClasses[metric.tone ?? "default"]
                    }`}
                  >
                    {metric.value}
                  </h2>
                  <p className="text-xs text-slate-400 mt-1.5 font-medium">
                    {metric.note}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            {table && (
              <div className="bg-white rounded-xl border border-slate-200/80 shadow-sm overflow-hidden">
                <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white">
                  <div>
                    <h2 className="font-semibold text-slate-900 text-base">
                      {table.title}
                    </h2>
                    {table.description && (
                      <p className="text-sm text-slate-500 mt-1">
                        {table.description}
                      </p>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <button type="button" onClick={() => handleDummyAction("Filter table", { section: title })} className="p-2 border border-slate-200 rounded-lg hover:bg-slate-50 text-slate-500 transition-colors duration-150 flex items-center justify-center"><span className="material-symbols-outlined text-[20px]">filter_list</span></button>
                    <button type="button" onClick={() => handleDummyAction("Download table", { section: title })} className="p-2 border border-slate-200 rounded-lg hover:bg-slate-50 text-slate-500 transition-colors duration-150 flex items-center justify-center"><span className="material-symbols-outlined text-[20px]">download</span></button>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full border-collapse text-left">
                    <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 text-xs font-semibold uppercase tracking-wider">
                      <tr>
                        {table.columns.map((column, index) => (
                          <th
                            key={column}
                            className={`p-4 font-semibold text-slate-600 ${
                              index > 1 ? "text-right" : ""
                            }`}
                          >
                            {column}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-sm">
                      {table.rows.map((row) => (
                        <tr
                          key={row.join("-")}
                          className="hover:bg-slate-50/60 transition-colors duration-150"
                        >
                          {row.map((cell, index) => (
                            <td
                              key={`${row[0]}-${cell}-${index}`}
                              className={`p-4 ${
                                index === 0
                                  ? "font-medium text-slate-900"
                                  : index > 1
                                  ? "text-right font-mono text-slate-700"
                                  : "text-slate-600"
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {fields.length > 0 && (
              <div className="bg-white rounded-xl border border-slate-200/80 shadow-sm overflow-hidden">
                <div className="p-5 border-b border-slate-100 bg-white">
                  <h2 className="font-semibold text-slate-900 text-base">
                    Entry Details
                  </h2>
                </div>
                <div className="p-6 grid sm:grid-cols-2 gap-5">
                  {fields.map((field) => (
                    <label key={field.label} className="block">
                      <span className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
                        {field.label}
                      </span>
                      <div className="relative">
                        <span className="material-symbols-outlined absolute left-3 top-2.5 text-slate-400 text-[20px]">
                          {field.icon}
                        </span>
                        {field.options ? (
                          <select
                            defaultValue=""
                            className="w-full appearance-none border border-slate-200 rounded-lg pl-10 pr-10 py-2.5 text-sm bg-slate-50/50 outline-none text-slate-700"
                          >
                            <option value="" disabled>
                              {field.placeholder}
                            </option>
                            {field.options.map((option) => (
                              <option key={option} value={option}>
                                {option}
                              </option>
                            ))}
                          </select>
                        ) : (
                          <input
                            placeholder={field.placeholder}
                            className="w-full border border-slate-200 rounded-lg pl-10 pr-4 py-2.5 text-sm bg-slate-50/50 outline-none placeholder-slate-400"
                          />
                        )}
                        {field.options && (
                          <span className="material-symbols-outlined pointer-events-none absolute right-3 top-2.5 text-slate-400 text-[20px]">
                            expand_more
                          </span>
                        )}
                      </div>
                    </label>
                  ))}
                </div>
                <div className="px-6 py-4 border-t border-slate-100 bg-slate-50/50 flex justify-end gap-3">
                  <button type="button" onClick={() => handleFormPreview("Save Draft", title)} className="border border-slate-200 bg-white text-slate-700 text-sm font-medium px-4 py-2.5 rounded-lg shadow-sm">Save Draft</button>
                  <button type="button" onClick={() => handleFormPreview("Submit Preview", title)} className="bg-slate-900 text-white text-sm font-medium px-4 py-2.5 rounded-lg shadow-sm">Submit Preview</button>
                </div>
              </div>
            )}
          </div>

          <div className="bg-white rounded-xl border border-slate-200/80 shadow-sm overflow-hidden self-start">
            <div className="p-5 border-b border-slate-100 bg-white">
              <h2 className="font-semibold text-slate-900 text-base">
                {sideTitle}
              </h2>
            </div>
            <div className="p-5 space-y-3">
              {sideItems.map((item, index) => (
                <div
                  key={item}
                  className="border border-slate-100 bg-white rounded-xl p-4 shadow-sm flex items-center gap-3"
                >
                  <span className="h-7 w-7 rounded-lg bg-slate-50 border border-slate-100 text-slate-500 flex items-center justify-center text-xs font-semibold">
                    {index + 1}
                  </span>
                  <p className="text-sm font-medium text-slate-700">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
