import { useNavigate, useParams } from "react-router-dom";
import { DUMMY_COURSES, DUMMY_USER } from "../assets/assets";
import { useEffect, useState } from "react";
import type { LectureData } from "./InstructorPanel";
import EditorHeader from "../components/instructor/EditorHeader";
import { toast } from "react-hot-toast/headless";
import CourseBasics from "../components/instructor/CourseBasics";
import CurriculumEditor from "../components/instructor/CurriculumEditor";
import ThumbnailUpload from "../components/instructor/ThumbnailUpload";

export interface FormState {
  title: string;
  description: string;
  category: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  price: number;
  thumbnail: string;
}

const CourseEditor = () => {
  const {id} = useParams<{id: string}>()
  const isEdit = Boolean(id)
  const navigate = useNavigate()
  const {user} = {user: DUMMY_USER}


  const [form, setForm] = useState<FormState>({
    title: "",
    description: "",
    category: "Design",
    level: "Beginner",
    price: 0,
    thumbnail: "",
  })

  const [lectures, setLectures] = useState<LectureData[]>([])
  const [loading, setLoading] = useState(isEdit)
  const [submitting, setSubmitting] = useState(false)
  const [uploadingthumb, setUploadingThumb] = useState(false)
  const [uploadingvideo, setUploadingVideo] = useState(false)

  useEffect(()=>{
    if(!user || !id) return;
    setLoading(false)
  },[user, id, navigate])

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    if(!form.title.trim()) return toast.error("Course title is required")
    if(!form.description.trim()) return toast.error("Course description is required")
    if(!form.category.trim()) return toast.error("Course category is required")
    if(!form.thumbnail) return toast.error("Please provide a course thumbnail")
    if(lectures.length === 0) return toast.error("At least one lecture is required")
    setSubmitting(false)
    }

    const handleFormFieldChange = <K extends keyof FormState>(key: K, value: FormState[K])=>{
       setForm((prev) => ({...prev, [key]: value}))
    }

    const handleUpload = async (file: File, type: "thumbnail" | "video"): Promise<string |null> => {
    console.log(file, type);
    if(type === "thumbnail"){
      setUploadingThumb(true)
    }else{
      setUploadingVideo(true);

    }

       setTimeout(()=>{
        if(type === "thumbnail"){
          setUploadingThumb(false);
        }else{
          setUploadingVideo(false);
        }
       },2000)

       return null;
    }

  if(!user || (user.role !== "instructor" && user.role !== "admin")) {
    return null;
  }

   if(loading) {
    return (  
      <div className="max-w-7xl mx-auto px-4 py-20 text-center text-xs text-secondary/45">Loading course editor...</div>  
    )
  }

  return (
    <div className="min-h-screen bg-white pb-20">
      {/* Course Edit Header */}
      <EditorHeader isEdit={isEdit} submitting={submitting} onSubmit={handleSubmit}/>

      <form onSubmit={handleSubmit} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
           {/* Left Columns: Overview & Curriculum */}
           <div className="lg:col-span-2 max-w-3xl space-y-8">
           <CourseBasics form={form} onChange={handleFormFieldChange}/>

        <CurriculumEditor lectures={lectures} onChange={setLectures} onUploadVideo={(file)=> handleUpload(file, "video")} uploadingVideo={uploadingvideo}/>
        </div>
         

         {/* Right Column: Thumbnail */}
         <div className="space-y-6">
          <ThumbnailUpload thumbnail = {form.thumbnail} uploading={uploadingthumb} onUpload={(file)=> handleUpload(file, "thumbnail")} onChange={(url)=> handleFormFieldChange("thumbnail", url)}/>
         </div>
        

        </div>
        
      </form>



    </div>
  )
}

export default CourseEditor

