import { useState } from 'react';
import { CheckCircle2, AlertCircle, MessageCircle, Copy, Check } from 'lucide-react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { adminService } from '../../services/adminService';
import {
  buildTuitionWhatsAppMessage,
  buildWhatsAppGroupShareUrl,
} from '../../utils/links';

const INITIAL_FORM = {
  title: '',
  subjectsText: '',
  classLevel: '',
  location: '',
  teachingMode: 'Offline',
  expectedFee: '',
  status: 'Active',
  description: '',
};

export function CreateTuition() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [error, setError] = useState('');
  const [createdTuition, setCreatedTuition] = useState(null);
  const [copied, setCopied] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const update = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const subjects = form.subjectsText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    if (
      !form.title.trim() ||
      !form.description.trim() ||
      subjects.length === 0 ||
      !form.classLevel.trim() ||
      !form.location.trim() ||
      !form.expectedFee.trim()
    ) {
      setError('Please fill in all required fields including at least one subject.');
      return;
    }

    setSubmitting(true);
    setError('');
    try {
      const res = await adminService.createTuition({
        title: form.title.trim(),
        description: form.description.trim(),
        subjects,
        classLevel: form.classLevel.trim(),
        location: form.location.trim(),
        teachingMode: form.teachingMode,
        expectedFee: form.expectedFee.trim(),
        status: form.status,
      });
      setCreatedTuition(res?.tuition || { ...form, subjects });
      setCopied(false);
      setForm(INITIAL_FORM);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyMessage = async () => {
    if (!createdTuition) return;
    try {
      await navigator.clipboard.writeText(buildTuitionWhatsAppMessage(createdTuition));
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <DashboardLayout role="admin" title="Create Tuition">
      {({ darkMode }) => {
        const cardSurface = darkMode
          ? 'bg-[#172033] border-white/8 text-[#E6ECF8]'
          : 'bg-white border-[#E7ECF5] text-[#1E293B] shadow-[0_6px_24px_-16px_rgba(30,41,59,0.14)]';
        const inputCls = darkMode
          ? 'h-11 w-full rounded-xl border border-white/12 bg-[#1D2840] px-3.5 text-[14px] text-white placeholder:text-[#7E90B0] focus:border-[#8FA8F0] focus:outline-none'
          : 'h-11 w-full rounded-xl border border-[#DCE3F2] bg-[#F8FAFE] px-3.5 text-[14px] text-[#1E293B] placeholder:text-[#8494AF] focus:border-[#5A7094] focus:bg-white focus:outline-none';
        const labelCls = `mb-1.5 block text-[12.5px] font-semibold ${darkMode ? 'text-[#C6D2E8]' : 'text-[#475569]'}`;

        return (
          <form onSubmit={handleSubmit} className={`mx-auto max-w-3xl space-y-6 rounded-2xl border p-6 sm:p-8 ${cardSurface}`}>
            <div>
              <h2 className="font-display text-xl font-bold">Publish a Tuition Listing</h2>
              <p className={`mt-1 text-[13.5px] ${darkMode ? 'text-[#9FB0CB]' : 'text-[#64748B]'}`}>
                Saved directly to MongoDB Atlas — share to your WhatsApp tutors group right after publishing.
              </p>
            </div>

            {error && (
              <div role="alert" className="flex items-start gap-2.5 rounded-xl border border-[#F5C7CA] bg-[#FDF1F2] px-4 py-3 text-[13.5px] text-[#8F353B]">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {createdTuition && (
              <div className="space-y-4 rounded-xl border border-[#BFE6CE] bg-[#EEF8F2] p-5 text-[#1B4D2F]">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#1A8F4D]" />
                  <div>
                    <p className="font-semibold">Tuition published: {createdTuition.title}</p>
                    <p className="mt-0.5 text-[13px] text-[#2B6342]">
                      Want to push this requirement to your WhatsApp tutors group?
                    </p>
                  </div>
                </div>

                <pre className="max-h-44 overflow-y-auto whitespace-pre-wrap rounded-lg border border-[#CBEAD7] bg-white p-3 font-sans text-[12.5px] leading-relaxed text-[#1E293B]">
                  {buildTuitionWhatsAppMessage(createdTuition)}
                </pre>

                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={buildWhatsAppGroupShareUrl(createdTuition)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center gap-2 rounded-xl bg-[#1A8F4D] px-4 text-[13.5px] font-semibold text-white transition-colors hover:bg-[#15773F]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Share to WhatsApp Group</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="inline-flex h-10 items-center gap-2 rounded-xl border border-[#BFE6CE] bg-white px-4 text-[13.5px] font-semibold text-[#1E293B] transition-colors hover:bg-[#F5FBF7] cursor-pointer"
                  >
                    {copied ? <Check className="h-4 w-4 text-[#1A8F4D]" /> : <Copy className="h-4 w-4" />}
                    <span>{copied ? 'Copied!' : 'Copy Message'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setCreatedTuition(null)}
                    className="ml-auto text-[12.5px] font-medium text-[#2B6342] hover:underline cursor-pointer"
                  >
                    Dismiss
                  </button>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="sm:col-span-2 block">
                <span className={labelCls}>Tuition Title *</span>
                <input className={inputCls} value={form.title} onChange={(e) => update('title', e.target.value)} placeholder="e.g. Class 10 Mathematics Board Prep" />
              </label>

              <label className="sm:col-span-2 block">
                <span className={labelCls}>Subjects (comma separated) *</span>
                <input className={inputCls} value={form.subjectsText} onChange={(e) => update('subjectsText', e.target.value)} placeholder="Mathematics, Physics" />
              </label>

              <label className="block">
                <span className={labelCls}>Class Level *</span>
                <input className={inputCls} value={form.classLevel} onChange={(e) => update('classLevel', e.target.value)} placeholder="e.g. Class 10 CBSE" />
              </label>

              <label className="block">
                <span className={labelCls}>Location *</span>
                <input className={inputCls} value={form.location} onChange={(e) => update('location', e.target.value)} placeholder="e.g. Jubilee Hills, Hyderabad" />
              </label>

              <label className="block">
                <span className={labelCls}>Teaching Mode *</span>
                <select className={inputCls} value={form.teachingMode} onChange={(e) => update('teachingMode', e.target.value)}>
                  <option value="Online">Online</option>
                  <option value="Offline">Offline</option>
                  <option value="Both">Both</option>
                </select>
              </label>

              <label className="block">
                <span className={labelCls}>Status</span>
                <select className={inputCls} value={form.status} onChange={(e) => update('status', e.target.value)}>
                  <option value="Active">Active</option>
                  <option value="Draft">Draft</option>
                  <option value="Closed">Closed</option>
                </select>
              </label>

              <label className="sm:col-span-2 block">
                <span className={labelCls}>Expected Fee *</span>
                <input className={inputCls} value={form.expectedFee} onChange={(e) => update('expectedFee', e.target.value)} placeholder="e.g. ₹9,000 / month" />
              </label>

              <label className="sm:col-span-2 block">
                <span className={labelCls}>Description *</span>
                <textarea
                  rows={4}
                  className={`${inputCls} h-auto py-3 resize-y`}
                  value={form.description}
                  onChange={(e) => update('description', e.target.value)}
                  placeholder="Schedule, syllabus focus, student goals, and tutor expectations..."
                />
              </label>
            </div>

            <div className={`flex justify-end border-t pt-6 ${darkMode ? 'border-white/8' : 'border-[#E7ECF5]'}`}>
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex h-11 items-center justify-center rounded-xl bg-[#5A7094] px-6 text-[14px] font-semibold text-white transition-colors hover:bg-[#495D7E] disabled:opacity-55 cursor-pointer"
              >
                {submitting ? 'Publishing...' : 'Publish Tuition'}
              </button>
            </div>
          </form>
        );
      }}
    </DashboardLayout>
  );
}
