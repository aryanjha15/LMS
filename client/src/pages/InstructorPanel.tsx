import { useEffect, useState } from "react";
import { DUMMY_COURSES, DUMMY_USER } from "../assets/assets";
import { BookOpenIcon, PlusCircleIcon, PlusIcon, UsersIcon, VideoIcon } from "lucide-react";
import { Link } from "react-router-dom";
import StatCard from "../components/instructor/StatCard";
import CourseItemRow from "../components/instructor/CourseItemRow";

export interface LectureData {
  _id?: string;
  title: string;
  videourl: string;
  duration?: string;
  freePreview?: boolean;
}
 export interface InstructorCourseData {
  _id: string;
  title: string;
  description: string;
  category: string;
  level: string;
  price: string;
  thumbnail: string;
  createdAt: string;
  lectures: LectureData[];
  enrolledStudents: string[];
}


const InstructorPanel = () => {

  const {user} = {user: DUMMY_USER}
  const [courses, setCourses] = useState<InstructorCourseData[]>([])

  const fetchInstructorCourses = async () => {
    setCourses(DUMMY_COURSES as any)
  }

  useEffect(()=>{
    if(!user) {return;}
    fetchInstructorCourses()
  }, [user])

  const handleDeleteCourse = async (courseId: string) => {
        if(!confirm("Are you sure you want to delete this course?")) return;
        console.log(courseId); 
   }

  if(!user || user.role !== "instructor" && user.role !== "admin") {
    return null;
  }

   const totalStudents = courses.reduce((acc, course) => acc + (course.enrolledStudents?.length || 0), 0);
   const totalLecturesCount = courses.reduce((acc, course) => acc + (course.lectures?.length || 0), 0);
  
   return (
    <div className="min-h-screen bg-[#f8fafc]">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        {/* Page Header */}
        <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
          <h1 className="text-2xl font-medium tracking-tight text-secondary">Instructor Panel</h1>
          <p className="mt-1.5 text-sm text-secondary/65">Create courses, manage and track Your Students</p>
          </div>
            <Link to="/instructor/editor" className="btn-create-course">
            <PlusIcon className="w-4 h-4 "/>
            Create new course
            </Link>
          </div>

        

        {/* Instructor Stats */}
        <div className="mb-8 flex max-md:flex-wrap gap-4">
          <StatCard icon={<BookOpenIcon className="w-4 h-4" />} label="Courses" value={courses.length} description="Courses authored" />
           <StatCard icon={<UsersIcon className="w-4 h-4" />} label="Students" value={totalStudents} description="Total enrollments" />
            <StatCard icon={<VideoIcon className="w-4 h-4" />} label="Video Lessons" value={totalLecturesCount} description="Published lessons" />
          </div>
        {/* Main Content */}
        <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white">
          {/* Section Header */}
          <div className="flex flex-col gap-3 border-b border-zinc-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
            <h2 className="text-sm font-medium">Your Courses</h2>
            <p className="mt-0.5 text-xs text-secondary/65">Manage your published and draft courses</p>
            </div>
          </div>

          {/* Course List or No Courses */}
          {courses.length > 0 ? (
            <div className="divide-y divide-zinc-100">
              {courses.map((course) => (
                
                  <CourseItemRow key={course._id} course={course} onDeleteCourse={handleDeleteCourse} />
              ))}
            </div>

          ) : (
            <div className="px-6 py-16 text-center">
              <div className="empty-state-icon-wrap">
                <BookOpenIcon className="h-6 w-6 text-secondary/45" />
              </div>
              <h3 className="mt-4 text-sm font-semibold">No courses yet</h3>
              <p className="mx-auto mt-1.5 max-w-sm text-xs leading-5 text-secondary/45">Start creating your first course. Add a thumbnail,structure your curriculum and publish your lessons</p>
              <Link to="/instructor/editor" className="btn-first-course">
                <PlusCircleIcon className="w-4 h-4" />
              Create your first course
              </Link>

            </div>

          )}
        </div>

      </div>
      </div>
  ) 
}

export default InstructorPanel