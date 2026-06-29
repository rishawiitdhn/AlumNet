import React from "react";
import {
  MdSearch,
  MdEdit,
  MdVideocam,
  MdCall,
  MdMoreVert,
  MdAttachFile,
  MdInsertEmoticon,
  MdSend,
  MdPeople,
  MdArrowForward,
} from "react-icons/md";
const ActionBox = () => {
  return (
    <div className="p-4 m-4 bg-indigo-50/60 border border-indigo-100 rounded-2xl shrink-0 hidden sm:block">
      <div className="flex gap-3">
        <div className="p-2 bg-indigo-100/80 rounded-xl text-indigo-600 h-fit flex items-center justify-center shrink-0">
          <MdPeople className="w-5 h-5" />
        </div>
        <div>
          <h4 className="font-semibold text-xs text-slate-950">
            Looking for a mentor?
          </h4>
          <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">
            Find alumni mentors who can guide you in your journey.
          </p>
          <button
            className="flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-700 mt-2 group transition cursor-pointer"
            onClick={() => Navigate("/alumnis")}
          >
            Explore Mentors
            <MdArrowForward className="w-3.5 h-3.5 transition group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ActionBox;
