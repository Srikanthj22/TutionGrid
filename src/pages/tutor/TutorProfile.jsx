import { useEffect, useState } from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { tutorProfileService } from '../../services/adminService';
import { Button } from '../../components/ui/Button';

const VERIFY_BADGE = {
  Pending: 'bg-[#FFF6E5] text-[#8A5A00] border-[#F4DFB3]',
  Verified: 'bg-[#EAF7EE] text-[#22663D] border-[#C2E5CD]',
  Rejected: 'bg-[#FDF1F2] text-[#9F3A41] border-[#F5C7CA]',
};

export function TutorProfile() {
  const { user } = useAuth();
  const [form, setForm] = useState({
    qualification: '',
    subjects: '',
    experience: '',
    teachingMode: 'Both',
    location: '',
    availability: '',
    bio: '',
  });
  const [verificationStatus, setVerificationStatus] = useState('Pending');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState({ type: '', text: '' });

  useEffect(() => {
    let active = true;
    tutorProfileService
      .getMyProfile()
      .then((data) => {
        if (!active || !data) return;
        setForm({
          qualification: data.qualification || '',
          subjects: Array.isArray(data.subjects) ? data.subjects.join(', ') : '',
          experience: data.experience || '',
          teachingMode: data.teachingMode || 'Both',
          location: data.location || '',
          availability: data.availability || '',
          bio: data.bio || '',
        });
        setVerificationStatus(data.verificationStatus || 'Pending');
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    const subjects = form.subjects
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    if (!form.qualification.trim() || subjects.length === 0 || !form.experience.trim() || !form.location.trim()) {
      setFeedback({ type: 'error', text: 'Qualification, subjects, experience, and location are required.' });
      return;
    }

    setSaving(true);
    setFeedback({ type: '', text: '' });
    try {
      const res = await tutorProfileService.saveMyProfile({
        qualification: form.qualification.trim(),
        subjects,
        experience: form.experience.trim(),
        teachingMode: form.teachingMode,
        location: form.location.trim(),
        availability: form.availability.trim(),
        bio: form.bio.trim(),
      });
      setVerificationStatus(res?.profile?.verificationStatus || verificationStatus);
      setFeedback({ type: 'success', text: 'Profile saved successfully.' });
    } catch (err) {
      setFeedback({ type: 'error', text: err.message });
    } finally {
      setSaving(false);
    }
  };

  return (
    <main>
      <section className="bg-hero-grid border-b border-white/10 text-white">
        <div className="mx-auto flex max-w-4xl flex-col gap-4 px-5 py-12 sm:flex-row sm:items-end sm:justify-between sm:px-8 lg:py-14">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.12em] text-white/75">
              <span className="h-1.5 w-1.5 rounded-full bg-[#A3F730]" aria-hidden="true" />
              <span>Tutor Profile</span>
            </div>
            <h1 className="font-display text-3xl font-bold tracking-[-0.03em] sm:text-4xl">
              {user?.name || 'My Profile'}
            </h1>
            <p className="mt-1.5 text-[14.5px] text-white/70">{user?.email}</p>
          </div>
          <span
            className={`inline-flex w-fit rounded-full border px-3.5 py-1 text-[12px] font-semibold ${
              VERIFY_BADGE[verificationStatus] || VERIFY_BADGE.Pending
            }`}
          >
            Verification: {verificationStatus}
          </span>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-10 sm:px-8 lg:py-14">
        {loading ? (
          <div className="h-72 animate-pulse rounded-2xl border border-[#E2E5DD] bg-white" />
        ) : (
          <form onSubmit={handleSave} className="space-y-6 rounded-2xl border border-[#E2E5DD] bg-white p-6 sm:p-8 lg:p-10">
            {feedback.text && (
              <div
                role="alert"
                className={`flex items-start gap-2.5 rounded-lg border px-4 py-3 text-[13.5px] ${
                  feedback.type === 'success'
                    ? 'border-[#C2E5CD] bg-[#EAF7EE] text-[#22663D]'
                    : 'border-[#F2C6C2] bg-[#FEF2F1] text-[#8F241A]'
                }`}
              >
                {feedback.type === 'success' ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                ) : (
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                )}
                <span>{feedback.text}</span>
              </div>
            )}

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 block text-[13px] font-medium text-[#1F231E]">Qualification *</span>
                <input
                  value={form.qualification}
                  onChange={(e) => setForm((p) => ({ ...p, qualification: e.target.value }))}
                  className="h-11 w-full rounded-lg border border-[#D4D8CE] bg-[#F9FAF7] px-3.5 text-[14px] focus:border-[#101210] focus:bg-white focus:outline-none"
                />
              </label>

              <label className="block">
                <span className="mb-1.5 block text-[13px] font-medium text-[#1F231E]">Experience *</span>
                <input
                  value={form.experience}
                  onChange={(e) => setForm((p) => ({ ...p, experience: e.target.value }))}
                  className="h-11 w-full rounded-lg border border-[#D4D8CE] bg-[#F9FAF7] px-3.5 text-[14px] focus:border-[#101210] focus:bg-white focus:outline-none"
                />
              </label>

              <label className="block sm:col-span-2">
                <span className="mb-1.5 block text-[13px] font-medium text-[#1F231E]">Subjects (comma separated) *</span>
                <input
                  value={form.subjects}
                  onChange={(e) => setForm((p) => ({ ...p, subjects: e.target.value }))}
                  className="h-11 w-full rounded-lg border border-[#D4D8CE] bg-[#F9FAF7] px-3.5 text-[14px] focus:border-[#101210] focus:bg-white focus:outline-none"
                />
              </label>

              <label className="block">
                <span className="mb-1.5 block text-[13px] font-medium text-[#1F231E]">Teaching Mode</span>
                <select
                  value={form.teachingMode}
                  onChange={(e) => setForm((p) => ({ ...p, teachingMode: e.target.value }))}
                  className="h-11 w-full rounded-lg border border-[#D4D8CE] bg-[#F9FAF7] px-3.5 text-[14px] focus:border-[#101210] focus:bg-white focus:outline-none"
                >
                  <option value="Online">Online</option>
                  <option value="Offline">Offline</option>
                  <option value="Both">Both</option>
                </select>
              </label>

              <label className="block">
                <span className="mb-1.5 block text-[13px] font-medium text-[#1F231E]">Location *</span>
                <input
                  value={form.location}
                  onChange={(e) => setForm((p) => ({ ...p, location: e.target.value }))}
                  className="h-11 w-full rounded-lg border border-[#D4D8CE] bg-[#F9FAF7] px-3.5 text-[14px] focus:border-[#101210] focus:bg-white focus:outline-none"
                />
              </label>

              <label className="block sm:col-span-2">
                <span className="mb-1.5 block text-[13px] font-medium text-[#1F231E]">Availability</span>
                <input
                  value={form.availability}
                  onChange={(e) => setForm((p) => ({ ...p, availability: e.target.value }))}
                  placeholder="e.g. Weekdays 5 PM – 8 PM"
                  className="h-11 w-full rounded-lg border border-[#D4D8CE] bg-[#F9FAF7] px-3.5 text-[14px] focus:border-[#101210] focus:bg-white focus:outline-none"
                />
              </label>

              <label className="block sm:col-span-2">
                <span className="mb-1.5 block text-[13px] font-medium text-[#1F231E]">Bio</span>
                <textarea
                  rows={4}
                  value={form.bio}
                  onChange={(e) => setForm((p) => ({ ...p, bio: e.target.value }))}
                  className="w-full rounded-lg border border-[#D4D8CE] bg-[#F9FAF7] p-3.5 text-[14px] focus:border-[#101210] focus:bg-white focus:outline-none resize-y"
                />
              </label>
            </div>

            <div className="flex justify-end border-t border-[#ECEFE8] pt-5">
              <Button type="submit" variant="primary" size="lg" showArrow disabled={saving}>
                {saving ? 'Saving...' : 'Save Profile'}
              </Button>
            </div>
          </form>
        )}
      </section>
    </main>
  );
}
