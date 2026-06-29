export default function SidebarLink({ icon: Icon, label, active, badge, onClick }) {
  return (
    <a className={`flex items-center justify-between cursor-pointer px-4 py-2.5 rounded-xl text-sm font-medium transition ${active ? 'bg-blue-600 text-white shadow-md shadow-blue-100' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'}`} onClick={onClick}>
      <div className="flex items-center gap-3">
        <Icon size={18} />
        <span>{label}</span>
      </div>
      {badge && (
        <span className={`text-[11px] font-bold px-1.5 py-0.5 rounded-full ${active ? 'bg-white/20 text-white' : 'bg-blue-50 text-blue-600'}`}>
          {badge}
        </span>
      )}
    </a>
  );
}