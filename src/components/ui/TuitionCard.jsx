import { Link } from 'react-router-dom';
import {
  MapPin,
  BookOpen,
  GraduationCap,
  MonitorSmartphone,
  Clock,
  ArrowUpRight,
  IndianRupee,
} from 'lucide-react';
import { StatusBadge } from './StatusBadge';
import { getRelativePostedLabel } from '../../utils/links';

const MODE_LABELS = {
  Online: { label: 'Online Live', style: 'bg-[#101210] text-white' },
  Offline: { label: 'Home / Offline', style: 'bg-[#F1F3EE] text-[#282D27] border border-[#DCE0D7]' },
  Both: { label: 'Hybrid (Both)', style: 'bg-[#ECFBD4] text-[#254A05] border border-[#C8E79A]' },
};

export function TuitionCard({ tuition }) {
  const mode = tuition.teachingMode || tuition.mode || 'Offline';
  const modeMeta = MODE_LABELS[mode] || MODE_LABELS.Offline;
  const postedLabel = getRelativePostedLabel(tuition.createdAt || tuition.postedAt);
  const tuitionId = tuition._id || tuition.id;
  const subjectsText = Array.isArray(tuition.subjects)
    ? tuition.subjects.join(', ')
    : tuition.subject || '—';
  const feeText = tuition.expectedFee || tuition.feeDisplay || '';

  return (
    <article className="group flex h-full flex-col rounded-xl border border-[#E2E5DD] bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#101210]/30 hover:shadow-[0_10px_28px_-14px_rgba(16,18,16,0.18)] sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span
          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${modeMeta.style}`}
        >
          <MonitorSmartphone className="h-3 w-3" aria-hidden="true" />
          {modeMeta.label}
        </span>
        <StatusBadge status={tuition.status} />
      </div>

      <h3 className="mt-4 font-display text-[19px] font-semibold leading-[1.28] text-[#101210]">
        <Link
          to={`/tuitions/${tuitionId}`}
          className="hover:underline decoration-[#A3F730] decoration-2 underline-offset-4"
        >
          {tuition.title}
        </Link>
      </h3>

      <dl className="mt-4 grid grid-cols-1 gap-2.5 text-[13.5px] text-[#4D534B] sm:grid-cols-2">
        <div className="flex items-center gap-2">
          <BookOpen className="h-4 w-4 shrink-0 text-[#6C736A]" aria-hidden="true" />
          <dd className="truncate font-medium text-[#1F231E]">{subjectsText}</dd>
        </div>
        <div className="flex items-center gap-2">
          <GraduationCap className="h-4 w-4 shrink-0 text-[#6C736A]" aria-hidden="true" />
          <dd className="truncate">{tuition.classLevel}</dd>
        </div>
        <div className="flex items-center gap-2 sm:col-span-2">
          <MapPin className="h-4 w-4 shrink-0 text-[#6C736A]" aria-hidden="true" />
          <dd className="truncate">{tuition.location || 'Online'}</dd>
        </div>
      </dl>

      {feeText && (
        <div className="mt-5 rounded-lg border border-[#ECEFE8] bg-[#F6F7F4] px-3.5 py-2.5">
          <span className="block text-[10.5px] font-medium uppercase tracking-wider text-[#6C736A]">
            Expected Fee
          </span>
          <span className="inline-flex items-center gap-0.5 text-[14px] font-semibold text-[#101210]">
            <IndianRupee className="h-3.5 w-3.5 text-[#3F6B0B]" aria-hidden="true" />
            {feeText.replace(/^₹\s*/, '')}
          </span>
        </div>
      )}

      <div className="mt-auto flex items-center justify-between gap-3 pt-5">
        <span className="inline-flex items-center gap-1.5 text-[12px] text-[#6C736A]">
          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
          Posted {postedLabel}
        </span>

        <Link
          to={`/tuitions/${tuitionId}`}
          className="inline-flex items-center gap-1.5 rounded-md bg-[#101210] px-3.5 py-2 text-[13px] font-medium text-white transition-all duration-200 hover:bg-[#A3F730] hover:text-[#0B0D0A]"
        >
          <span>View Details</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
