import { CiCircleCheck } from "react-icons/ci";

export default function ChecklistItem({ label, checked }) {
  return (
    <div className="flex items-center gap-2.5 text-xs font-medium text-slate-600">
      {checked ? (
        <CiCircleCheck className="text-green-500 shrink-0" size={16} />
      ) : (
        <div className="w-4 h-4 rounded-full border-2 border-slate-300 shrink-0" />
      )}
      <span className={checked ? 'text-slate-500 line-through decoration-slate-300' : 'text-slate-700'}>{label}</span>
    </div>
  );
}