import { CheckCircle2Icon, LockIcon, PlayIcon, XIcon } from "lucide-react";

interface Lecture {
 _id: string;
 title: string;
 videoUrl: string;
 duration?: string;
 freePreview?: boolean;
 locked?: boolean;
 }

 interface CourseData{
  _id: string;
  title: string;
  description: string;
  category: string;
  instructorName: string;
  thumbnail: string;
  lectures: Lecture[];
 } 

 interface PlayerRightSidebarProps{
    course: CourseData;
    currentLectureIndex: number;
    completedLectures: string[];
    onSelectLecture: (index: number) => void;
    user: any;
    isOpen?: boolean;
    onClose?: () => void;

 }
const PlayerRightSidebar = ({course, currentLectureIndex, completedLectures, onSelectLecture, isOpen = true, onClose} : PlayerRightSidebarProps) => {

    if(!isOpen) return null;

    const totalLectures = Math.max(course.lectures?.length || 1, 1);
    const completedLecturesCount = completedLectures.length;
    const progress = totalLectures > 0
      ? Math.round((completedLecturesCount / totalLectures) * 100)
      : 0;

    const renderPlaylist = () => (
      <>
        <div className="mb-5">
          <p className="text-[11px] text-secondary/55 mb-1">Course</p>
          <h2 className="text-sm font-semibold text-secondary leading-snug">{course.title}</h2>
        </div>
         
         {/* Progress Bar Header */}
        <div className="mb-5">
          <div className="flex items-center justify-between mb-2 text-[11px]">
            <span className="font-medium text-secondary/75">
              {completedLecturesCount} of {totalLectures} completed
            </span>
            <span className="font-semibold text-primary">{progress}%</span>
          </div>

          {/* Dynamic Segmented Progress Bar */}
          <div className="flex gap-1.5">
            {course.lectures.map((lecture) => (
              <div
                key={lecture._id}
                className={`h-1.5 flex-1 rounded-full ${
                  completedLectures.includes(lecture._id) ? "bg-primary" : "bg-zinc-200"
                }`}
              />
            ))}
          </div>
        </div>

         {/* Lessons / Chapter Playlist */}
        <div className="space-y-1.5">
          {course.lectures.map((lecture, index) => {
            const isActive = index === currentLectureIndex;
            const isCompleted = completedLectures.includes(lecture._id);
            const isLocked = !isCompleted && index > currentLectureIndex;

            return (
              <button
                key={lecture._id}
                type="button"
                onClick={() => onSelectLecture(index)}
                disabled={isLocked}
                className={`w-full flex items-center gap-3 rounded-lg border px-3 py-2.5 text-left transition ${
                  isActive
                    ? "border-indigo-100 bg-indigo-50"
                    : "border-transparent hover:border-zinc-200 hover:bg-zinc-50"
                } ${isLocked ? "cursor-not-allowed opacity-50" : ""}`}
              >
                <span className={`shrink-0 ${isActive ? "text-primary" : "text-secondary/45"}`}>
                  {isLocked ? (
                    <LockIcon className="size-4" />
                  ) : isCompleted ? (
                    <CheckCircle2Icon className="size-4 text-primary" />
                  ) : (
                    <span className="size-5 rounded-full border border-current flex items-center justify-center">
                      <PlayIcon className="size-2.5 fill-current" />
                    </span>
                  )}
                </span>
                <span className="min-w-0 flex-1">
                  <span className={`block truncate text-xs ${isActive ? "font-semibold text-primary" : "font-medium text-secondary"}`}>
                    {lecture.title}
                  </span>
                  {lecture.duration && (
                    <span className="block text-[10px] text-secondary/55 mt-0.5">{lecture.duration}</span>
                  )}
                </span>
                <span className="text-[10px] text-secondary/45">{index + 1}</span>
              </button>
            );
          })}
        </div>
      </>
    );

  return (
    <>
    {/* Desktop */}
    <aside className="player-sidebar-desktop">
      <div className="flex items-center justify-between pb-3 mb-4 border-b border-zinc-100">
        <span className="text-xs font-semibold uppercase tracking-wider">Curriculum Playlist</span>
        <button type="button" onClick={onClose} className="btn-nav-icon" title="Close">
          <XIcon className="size-5"/>
        </button>
      </div>
      {renderPlaylist()}
    </aside>
    


    {/* Mobile/Tablet */}
    <div className="lg:hidden fixed inset-0 z-50 flex justify-end">
        <div className="fixed inset-0 bg-secondary/40 transition-opacity" onClick={onClose}/>
    
        <div className="player-sidebar-mobile-overlay">
           <div className="flex items-center justify-between pb-3 mb-4 border-b border-zinc-100">
              <span className="text-xs font-semibold uppercase tracking-wider">Curriculum Playlist</span>
              <button type="button" onClick={onClose} className="btn-nav-icon" title="Close">
                <XIcon className="size-5"/>
              </button>
           </div>

        {renderPlaylist()}
        </div>
    </div>
    
    </>
    
  )
}

export default PlayerRightSidebar
