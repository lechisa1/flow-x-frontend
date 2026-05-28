import React, { useState, useEffect, useRef } from "react";
import {
  X,
  Send,
  Calendar,
  Paperclip,
  Megaphone,
  FileText,
  Users,
  ChevronDown,
  Trash2,
  Loader2,
} from "lucide-react";
import {
  noticesService,
  BackendCategory,
} from "../../../api/services/notices.service";
import { organizationService } from "../../../api/services/organization.service";
import type { OrganizationNode } from "../../../api/types/organization.types";

interface CreateNoticeFormProps {
  onClose: () => void;
  onSuccess?: () => void;
}

const flattenOrgNodes = (nodes: OrganizationNode[]): OrganizationNode[] => {
  if (!Array.isArray(nodes)) return [];
  return nodes.reduce((acc, node) => {
    acc.push(node);
    if (node.children && node.children.length > 0) {
      acc.push(...flattenOrgNodes(node.children));
    }
    return acc;
  }, [] as OrganizationNode[]);
};

export default function CreateNoticeForm({
  onClose,
  onSuccess,
}: CreateNoticeFormProps) {
  const [form, setForm] = useState({
    agenda: "",
    categoryId: "",
    description: "",
    expiryDateTime: "",
    scheduledPublishAt: "",
    noticeType: "general",
    targetIds: [] as string[],
    attachments: [] as File[],
  });
  const [categories, setCategories] = useState<BackendCategory[]>([]);
  const [flatOrgNodes, setFlatOrgNodes] = useState<OrganizationNode[]>([]);
  const [targetSelection, setTargetSelection] = useState<"all" | "specific">(
    "all",
  );
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [categoriesResponse, orgNodesResponse] = await Promise.all([
          noticesService.getCategories(),
          organizationService.getAllNodes(),
        ]);
        setCategories(categoriesResponse);
        setFlatOrgNodes(flattenOrgNodes(orgNodesResponse));
      } catch (error) {
        console.error("Failed to fetch data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const set = (key: keyof typeof form, value: string | string[] | File[]) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const handleSubmit = async () => {
    if (!form.agenda.trim() || !form.categoryId || !form.description.trim()) {
      return;
    }

    setSubmitting(true);
    try {
      const targetIds =
        targetSelection === "all"
          ? flatOrgNodes.map((n) => n.org_node_id)
          : form.targetIds;

      await noticesService.create({
        title: form.agenda,
        content: form.description,
        category_id: form.categoryId,
        notice_type: form.noticeType,
        scheduled_publish_at: form.scheduledPublishAt || undefined,
        expires_at: form.expiryDateTime || undefined,
        target_type: "org_node",
        target_ids: targetIds,
        attachments: form.attachments.length > 0 ? form.attachments : undefined,
      });
      onSuccess?.();
      onClose();
    } catch (error) {
      console.error("Failed to create notice:", error);
    } finally {
      setSubmitting(false);
    }
  };

  const labelCls =
    "block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2";
  const inputCls =
    "w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-4 focus:ring-[#143481]/5 focus:border-[#143481] transition-all duration-200 shadow-sm";

  return (
    <div className="flex flex-col h-full bg-slate-50/50 max-w-4xl mx-auto rounded-2xl overflow-hidden">
      {/* ── Header ── */}
      <div className="flex items-center justify-between px-8 py-5 bg-white border-b border-slate-100 flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-[#143481]/5 text-[#143481] rounded-xl">
            <Megaphone size={22} className="stroke-[2]" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900 tracking-tight">
              Publish New Notice
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Broadcast updates and announcements to your team
            </p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-all duration-200"
        >
          <X size={20} />
        </button>
      </div>

      {/* ── Form body ── */}
      <div className="flex-1 overflow-y-auto px-8 py-6 flex flex-col gap-6">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-3 text-slate-400">
            <Loader2 className="animate-spin text-[#143481]" size={32} />
            <p className="text-sm font-medium">
              Loading form configurations...
            </p>
          </div>
        ) : (
          <>
            {/* Row 1 — Agenda + Category */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Notice Agenda */}
              <div>
                <label className={labelCls}>
                  Notice Agenda <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g., Q3 Strategy Alignment Meeting"
                  value={form.agenda}
                  onChange={(e) => set("agenda", e.target.value)}
                  className={inputCls}
                />
              </div>

              {/* Notice Category */}
              <div>
                <label className={labelCls}>
                  Notice Category <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <select
                    value={form.categoryId}
                    onChange={(e) => set("categoryId", e.target.value)}
                    className={`${inputCls} appearance-none pr-10 cursor-pointer text-slate-700`}
                    disabled={loading}
                  >
                    <option value="" className="text-slate-400">
                      Select Category
                    </option>
                    {categories.map((c) => (
                      <option key={c.category_id} value={c.category_id}>
                        {c.category_name}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                    size={16}
                  />
                </div>
              </div>
            </div>

            {/* Row 2 — Description */}
            <div>
              <label className={labelCls}>
                Notice Description <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <textarea
                  rows={4}
                  placeholder="Provide detailed content or context for this notice..."
                  value={form.description}
                  onChange={(e) => set("description", e.target.value)}
                  className={`${inputCls} resize-none pt-3`}
                />
              </div>
            </div>

            {/* Row 3 — Timing Settings */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 p-4 bg-white border border-slate-100 rounded-xl shadow-sm">
              {/* Scheduled Publish At */}
              <div>
                <label className={labelCls}>Scheduled Publish (optional)</label>
                <div className="relative">
                  <input
                    type="datetime-local"
                    value={form.scheduledPublishAt}
                    onChange={(e) => set("scheduledPublishAt", e.target.value)}
                    className={`${inputCls} pr-10`}
                  />
                  <Calendar
                    size={16}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                  />
                </div>
              </div>

              {/* Expiry date & time */}
              <div>
                <label className={labelCls}>
                  Expiry Date &amp; Time (optional)
                </label>
                <div className="relative">
                  <input
                    type="datetime-local"
                    value={form.expiryDateTime}
                    onChange={(e) => set("expiryDateTime", e.target.value)}
                    className={`${inputCls} pr-10`}
                  />
                  <Calendar
                    size={16}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                  />
                </div>
              </div>
            </div>

            {/* Row 4 — Target Audience */}
            <div className="p-5 bg-white border border-slate-100 rounded-xl shadow-sm">
              <div className="flex items-center gap-2 mb-3">
                <Users size={16} className="text-[#143481]" />
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Target Audience
                </label>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <label
                  className={`flex items-center justify-between p-3.5 rounded-xl border cursor-pointer transition-all ${
                    targetSelection === "all"
                      ? "border-[#143481] bg-[#143481]/5 text-[#143481]"
                      : "border-slate-200 hover:bg-slate-50 text-slate-600"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="target"
                      value="all"
                      checked={targetSelection === "all"}
                      onChange={() => setTargetSelection("all")}
                      className="accent-[#143481] h-4 w-4"
                    />
                    <span className="text-sm font-medium">
                      Entire Organization
                    </span>
                  </div>
                </label>

                <label
                  className={`flex items-center justify-between p-3.5 rounded-xl border cursor-pointer transition-all ${
                    targetSelection === "specific"
                      ? "border-[#143481] bg-[#143481]/5 text-[#143481]"
                      : "border-slate-200 hover:bg-slate-50 text-slate-600"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="target"
                      value="specific"
                      checked={targetSelection === "specific"}
                      onChange={() => setTargetSelection("specific")}
                      className="accent-[#143481] h-4 w-4"
                    />
                    <span className="text-sm font-medium">
                      Specific Departments
                    </span>
                  </div>
                </label>
              </div>

              {targetSelection === "specific" && (
                <div className="mt-4 max-h-44 overflow-y-auto border border-slate-100 rounded-xl p-2 bg-slate-50/50 divide-y divide-slate-100">
                  {flatOrgNodes.map((node) => (
                    <label
                      key={node.org_node_id}
                      className="flex items-center gap-3 p-2.5 hover:bg-white rounded-lg transition-colors cursor-pointer group"
                    >
                      <input
                        type="checkbox"
                        checked={form.targetIds.includes(node.org_node_id)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            set("targetIds", [
                              ...form.targetIds,
                              node.org_node_id,
                            ]);
                          } else {
                            set(
                              "targetIds",
                              form.targetIds.filter(
                                (id) => id !== node.org_node_id,
                              ),
                            );
                          }
                        }}
                        className="rounded accent-[#143481] text-white h-4 w-4 border-slate-300 focus:ring-0"
                      />
                      <span className="text-sm text-slate-700 font-medium group-hover:text-slate-900">
                        {node.node_name}
                      </span>
                    </label>
                  ))}
                </div>
              )}
            </div>

            {/* Row 5 — Attachments */}
            <div className="p-5 bg-white border border-slate-100 rounded-xl shadow-sm">
              <label className={labelCls}>Supporting Documentation</label>
              <div
                className="border-2 border-dashed border-slate-200 rounded-xl px-5 py-6 flex flex-col items-center justify-center bg-slate-50/50 cursor-pointer hover:bg-slate-50 hover:border-[#143481]/40 transition-all duration-200 group"
                onClick={() => fileInputRef.current?.click()}
              >
                <div className="p-2.5 bg-white border border-slate-100 rounded-xl text-slate-400 group-hover:text-[#143481] shadow-sm mb-2.5 transition-colors">
                  <Paperclip size={18} />
                </div>
                <p className="text-sm font-medium text-slate-700">
                  Click to upload files
                </p>
                <p className="text-xs text-slate-400 mt-1">
                  Upload any dynamic materials or reference PDFs
                </p>

                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  className="hidden"
                  onChange={(e) => {
                    const files = Array.from(e.target.files || []);
                    set("attachments", files);
                  }}
                />
              </div>

              {form.attachments.length > 0 && (
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {form.attachments.map((file, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between text-xs bg-slate-50 border border-slate-200/60 pl-3 pr-2 py-2 rounded-xl text-slate-700 font-medium group"
                    >
                      <div className="flex items-center gap-2 truncate pr-2">
                        <FileText
                          size={14}
                          className="text-[#143481] flex-shrink-0"
                        />
                        <span className="truncate">{file.name}</span>
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          set(
                            "attachments",
                            form.attachments.filter((_, i) => i !== idx),
                          );
                        }}
                        className="p-1 text-slate-400 hover:text-rose-500 rounded-lg hover:bg-white transition-all shadow-none hover:shadow-sm"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )}
      </div>

      {/* ── Footer buttons ── */}
      <div className="flex items-center justify-end gap-3 px-8 py-5 bg-white border-t border-slate-100 flex-shrink-0">
        <button
          onClick={onClose}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-600 text-sm font-semibold hover:bg-slate-50 transition-all active:scale-[0.98]"
        >
          Cancel
        </button>
        <button
          onClick={handleSubmit}
          disabled={
            submitting ||
            loading ||
            !form.agenda.trim() ||
            !form.categoryId ||
            !form.description.trim()
          }
          className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#143481] text-white text-sm font-semibold hover:bg-[#1a42a8] transition-all disabled:opacity-40 disabled:pointer-events-none shadow-md shadow-[#143481]/10 active:scale-[0.98]"
        >
          {submitting ? (
            <>
              <Loader2 className="animate-spin" size={16} />
              <span>Publishing...</span>
            </>
          ) : (
            <>
              <Send size={15} />
              <span>Publish Notice</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
