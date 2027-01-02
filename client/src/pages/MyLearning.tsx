import { useEffect, useState } from "react";
import { DUMMY_COURSES, DUMMY_USER } from "../assets/assets";
import { ArrowRightIcon, BookOpenIcon, PlayCircleIcon } from "lucide-react";
import { Link } from "react-router-dom";

interface EnrolledCourse {
  _id: string;
  title: string;
  description: string;
  category: string;
  level: string;
  instructorName: string;
  thumbnail: string;
  lectures: any[];
  completedLecturesCount?: number;
  progressPercentage: number;
  isCompleted: boolean;
  price?: number;
}

const MyLearning = () => {

  const { user } = {user: DUMMY_USER as any};
  const [courses, setCourses] = useState<EnrolledCourse[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(()=>{
    if(!user){
      setLoading(false)
      return;
    }
     
    const fetchEnrolledCourses = async () => {
      
        setCourses(DUMMY_COURSES)
        setLoading(false)
      
    }
     fetchEnrolledCourses()
    },[user])

    if(!user){
      return (
        <div className="max-w-md mx-auto px-4 py-24 text-center">
          <BookOpenIcon className="w-10 h-10 mx-auto text-primary mb-3" />
          <h2 className="text-xl font-medium mb-2">My Courses & Learning</h2>
          <p className="text-secondary/65 text-xs mb-6">
            Please sign in to view your enrolled courses and learning progress.
          </p>
          <button className="btn-cta-primary">Sign In</button>
        </div>
      )
    }

    if (loading) {
      return (
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-0 pb-16">
          {/* Loading header */}
          <div className="flex items-end justify-between gap-4 mb-8 py-10 border-b border-zinc-100">
            <div>
              <div className="h-7 w-56 rounded-md bg-zinc-100 animate-pulse" />
              <div className="mt-3 h-4 w-72 max-w-full rounded-md bg-zinc-100 animate-pulse" />
            </div>
            <div className="h-4 w-28 rounded-md bg-zinc-100 animate-pulse" />
          </div>

          {/* Loading course cards */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div key={item} className="h-64 rounded-xl border border-zinc-100 animate-pulse bg-zinc-50">
                <div className="h-[196px] bg-zinc-100" />
                <div className="px-5 pt-5">
                  <div className="h-3 w-20 rounded bg-zinc-100 mb-3" />
                  <div className="h-4 w-4/5 rounded bg-zinc-100 mb-2" />
                  <div className="h-3 w-32 rounded bg-zinc-100" />
                </div>
                <div className="px-5 mt-7">
                  <div className="flex justify-between mb-2">
                    <div className="h-3 w-12 rounded bg-zinc-100" />
                    <div className="h-3 w-8 rounded bg-zinc-100" />
                  </div>
                  <div className="h-1.5 rounded-full bg-zinc-100" />
                  <div className="h-3 w-36 rounded bg-zinc-100 mt-3" />
                  <div className="h-8 rounded-lg bg-zinc-100 mt-4" />
                </div>
              </div>
            ))}
          </div>
        </div>
      )
    }

  return (
    <div className="max-w-[1088px] mx-auto px-4 sm:px-0 bg-white min-h-screen">
      {/* Page header and enrolled course count */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 py-10 border-b border-zinc-100">
        <div>
          <h1 className="text-2xl font-medium tracking-tight text-secondary">My Courses & Learning</h1>
          <p className="mt-1.5 text-sm text-secondary/65">Manage and track your learning progress.</p>
        </div>

        {courses.length > 0 && (
          <div className="flex items-center gap-2">
            <span className="text-sm text-secondary/80">{courses.length} enrolled {courses.length === 1 ? "course" : "courses"}</span>
          </div>
        )}
      </div>

      {courses.length === 0 ? (
        // Empty learning state
        <div className="rounded-2xl border border-dashed border-zinc-300 bg-zinc-50/60 text-center py-16 px-6">
          <BookOpenIcon className="size-10 mx-auto text-primary mb-4" />
          <h2 className="font-semibold text-secondary mb-2">No courses yet</h2>
          <p className="text-sm text-secondary/65 mb-6">Explore the curriculum and start your first course.</p>
          <Link to="/courses" className="btn-cta-primary inline-flex items-center gap-2">
            Browse courses
            <ArrowRightIcon className="size-4" />
          </Link>
        </div>
      ) : (
        // Enrolled course grid
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((course) => {
            // Progress and completion calculations
            const completedCount = course.completedLecturesCount ?? 0;
            const lectureCount = course.lectures?.length ?? 0;
            const calculatedProgress = lectureCount > 0
              ? Math.round((completedCount / lectureCount) * 100)
              : course.progressPercentage;
            const progress = Math.min(100, Math.max(0, course.progressPercentage || calculatedProgress || 0));
            const isCompleted = Boolean(course.isCompleted || progress === 100);
            const resumeLectureIndex = isCompleted
              ? Math.max(lectureCount - 1, 0)
              : Math.min(completedCount, Math.max(lectureCount - 1, 0));
            const resumeLectureId = course.lectures?.[resumeLectureIndex]?._id;
            const resumeUrl = resumeLectureId
              ? `/learn/${course._id}?lecture=${resumeLectureId}`
              : `/learn/${course._id}`;

            return (
              // Course information card
              <article key={course._id} className="my-learning-card group h-[412px]">
                <Link to={resumeUrl} className="block h-[292px]">
                  {/* Course thumbnail */}
                  <div className="relative h-[196px] w-full overflow-hidden bg-secondary/5">
                    <img
                      src={course.thumbnail}
                      alt={course.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Course category, title, and instructor information */}
                  <div className="h-[96px] px-5 pt-5">
                    <p className="text-[10px] leading-4 font-semibold uppercase tracking-wider text-primary mb-1">{course.category}</p>
                    <h2 className="font-semibold text-[13px] leading-5 text-secondary mb-1 line-clamp-2">{course.title}</h2>
                    <p className="text-[11px] leading-4 text-secondary/55">{course.instructorName}</p>
                  </div>
                </Link>

                {/* Progress bar and resume/continue action */}
                <div className="h-[120px] w-full shrink-0 px-5 pt-2 pb-0">
                  <div className="flex items-center justify-between mb-1.5 text-[11px] leading-4">
                    <span className="font-semibold text-secondary/80">Progress</span>
                    <span className="font-semibold text-primary">{progress}%</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-zinc-100 mb-1">
                    <div
                      className="h-full rounded-full bg-primary transition-all duration-300"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <p className="text-[10px] leading-4 text-secondary/45">
                    {completedCount} of {lectureCount} lessons completed
                  </p>
                  <Link
                    to={resumeUrl}
                    className="mt-2 flex h-8 w-full min-w-0 shrink-0 items-center justify-center gap-2 rounded-lg bg-primary px-4 text-[11px] font-semibold text-white transition hover:opacity-90"
                  >
                    <PlayCircleIcon className="size-3.5" />
                    Resume Learning
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default MyLearning
