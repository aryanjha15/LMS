import { Link, useParams, useSearchParams } from "react-router-dom";
import { DUMMY_COURSES, DUMMY_USER } from "../assets/assets";
import { useEffect, useState } from "react";
import { ChevronLeftIcon, ChevronRightIcon, ListVideoIcon, PlayIcon } from "lucide-react";
import PlayerLessonInfo from "../components/player/PlayerLessonInfo";
import PlayerRightSidebar from "../components/player/PlayerRightSidebar";

interface Lecture {
 _id: string;
 title: string;
 videoUrl: string;
 duration?: string;
 freePreview?: boolean;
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

const CoursePlayer = () => {

  const {id} =useParams<{id: string}>()
  const [searchParams, setSearchParams] = useSearchParams()
  const {user} = {user: DUMMY_USER as any}

  const [course, setCourse] = useState<CourseData | null>(null)
  const [currentLectureIndex, setCurrentLectureIndex] = useState(0)
  const [completedLectures, setCompletedLectures] = useState<string[]>([])
  const [loading, setLoading] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(()=>{
    if(!user){
      return;
    }

     const fetchCourseAndProgress = async () => {
      const selectedCourse = DUMMY_COURSES.find((item) => item._id === id) ?? DUMMY_COURSES[0]
      setCourse(selectedCourse)

      const lectureId = searchParams.get("lecture")
      const lectureIndex = selectedCourse.lectures.findIndex((lecture) => lecture._id === lectureId)
      setCurrentLectureIndex(lectureIndex >= 0 ? lectureIndex : 0)
      setLoading(false)
     }

     if(id) fetchCourseAndProgress()

  },[id, user])

  const activeLecture = course?.lectures?.[currentLectureIndex];
  const totalLectures = Math.max(course?.lectures?.length || 1,1)
  const handleSelectLecture = (index: number)=> {
    if(!course?.lectures) return;
    setCurrentLectureIndex(index);
    const selectedId = course.lectures[index]?._id;
    if(selectedId){
      setSearchParams({lecture: selectedId})
    }
    setIsPlaying(true)
  }
  const handleNextLecture = () => {
    if(course?.lectures && currentLectureIndex < course.lectures.length - 1){
      handleSelectLecture(currentLectureIndex + 1)
    }
  }

  const handlePrevLecture = () => {
    if(currentLectureIndex > 0){
      handleSelectLecture(currentLectureIndex - 1)
    }
  }

  const handleToggleCompletion = async ()=>{
    if(!activeLecture) return;
  }

  if(loading){
    return (
      <div className="h-full w-full bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-10 h-10 border-3 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-3"/>
          <p className="text-secondary/45 text-xs">Loading classroom...</p>
        </div>

      </div>
    )
  }

  if(!course || !activeLecture){
    return(
      <div className="h-full w-full bg-white flex items-center justify-center">
       <div className="text-center">
        <h2 className="text-lg font-semibold mb-2">Lecture not found</h2>
        <Link to="/courses">
        Back to Course
        </Link>

       </div>
      </div>
    )
  }
  return (
    <div className="h-full w-full bg-white flex flex-col md:flex-row antialiased font-urbanist select-none overflow-hidden">
      {/* Mobile / Tablet Lessons Drawer Toggle */}
      <div className="lg:hidden flex items-center justify-between px-4 py-2 border-b border-zinc-200 bg-zinc-50 shrink-0">
        <span className="text-xs font-medium text-secondary/80 truncate max-w-55">{course.title}</span>
        <button type="button" onClick={() => setSidebarOpen(true)}>
          <ListVideoIcon className="w-3.5 h-3.5"/>
          <span>
            Lessons ({currentLectureIndex + 1}/{totalLectures} )
          </span>
        </button>
        </div>
      {/* Main Center Content Area */}
      <main className="flex-1 h-full min-w-0 overflow-y-auto px-4 sm:px-8 xl:px-12 py-6 sm:py-8 bg-white">
       <div className="max-w-4xl 2xl:max-w-5xl mx-auto w-full">
        {/* BreadCrumbs */}
        <div className="flex items-center gap-1.5 text-xs text-secondary/65 tracking-wide mb-5">
        <Link to="/courses" className="hover:text-secondary transition">
        Courses
        </Link>
        <span className="text-secondary/20">/</span>
        <Link to={`/courses/?category=${course.category}`} className="hover:text-secondary transition">
         {course.category}
        </Link>
        <span className="text-secondary/20">/</span>
        <span className="text-secondary font-medium truncate">{course.title}</span>
        </div>
        {/* Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-6">
           <div className="min-w-0">
            <h1 className="text-xl sm:text-2xl lg:text-3xl font-medium tracking-tight leading-tight">{activeLecture.title}</h1>
            <p className="text-xs sm:text-sm text-secondary/80 mt-1 truncate">{course.instructorName}</p>
           </div>

           <div className="flex items-center gap-2 sm:gap-3 shrink-0 pt-1 self-start sm:self-auto">
            <button 
            onClick={()=> setSidebarOpen(!sidebarOpen)}
            className={`hidden lg:inline-flex items-center gap-1. px-2.5 py-1.5 rounded-md border text-xs font-medium transition ${sidebarOpen ? 
              "bg-indigo-50 border-indigo-100 text-primary" : "bg-white border-zinc-200 text-secondary/80 hover:bg-zinc-50"
            }`}
            title="Toggle Curriculum Playlist">
              <ListVideoIcon className="w-3.5 h-3.5"/>
              <span>Playlist</span>
            </button>

            <span className="text-[11px] font-medium text-secondary/80 uppercase tracking-wider" >
              CHAPTER {currentLectureIndex +1}/{totalLectures}
            </span>
            <div className="flex items-center gap-1">
              <button className="btn-nav-prev" title="Previous Lesson"
              disabled={currentLectureIndex === 0}
              onClick={handlePrevLecture}>
                <ChevronLeftIcon className="size-4"/>
              </button>

              <button className="btn-nav-next" title="Next Lesson"
              disabled={currentLectureIndex === totalLectures - 1}
              onClick={handleNextLecture}>
                <ChevronRightIcon className="size-4"/>
              </button>


            </div>
           </div>
        </div>
        {/* Video Player Stage */}
        <div className="relative aspect-video rounded-xl sm:rounded-2xl overflow-hidden bg-secondary border border-zinc-200">
          {isPlaying ? (
            <video key={activeLecture.videoUrl} src={activeLecture.videoUrl} controls autoPlay className="w-full h-full object-contain bg-black" />
          ) : (
            <div 
            onClick={()=> setIsPlaying(true)}
            className="relative w-full h-full cursor-pointer group">
              <img src={course.thumbnail || "/images/course_cover_1.jpg"} alt={activeLecture.title} className="w-full h-full object-cover" />

              <div className="absolute inset-0 flex items-center justify-center bg-black/15 hover:bg-black/25 transition">
              <div className="w-16 h-16 rounded-full bg-white/80 flex items-center justify-center border border-white/80 group-hover:scale-105 transition">
              <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center">
                <PlayIcon className="size-5 fill-primary text-primary ml-0.5" />

              </div>

              </div>
              </div>
                
            </div>
          )}

        </div>
        {/* Lesson Overview & Completion */}
        <PlayerLessonInfo activeLecture={activeLecture} course={course} completedLectures={completedLectures} onToggleCompletion={handleToggleCompletion}/>

       </div>
      </main>
      {/* Right Sidebar (Syllabus & Discussion) */}
      <PlayerRightSidebar
      course={course}
      currentLectureIndex={currentLectureIndex}
      completedLectures={completedLectures}
      onSelectLecture={(idx)=>{
        handleSelectLecture(idx);
        if(typeof window !== "undefined" && window.innerWidth < 1024){
          setSidebarOpen(false);
        }
      }}
      user={user}
      isOpen ={sidebarOpen}
      onClose={()=> setSidebarOpen(false)}/>
    </div>
  )
}

export default CoursePlayer
