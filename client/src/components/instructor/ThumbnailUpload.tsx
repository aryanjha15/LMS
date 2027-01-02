import { UploadCloudIcon, XIcon } from "lucide-react";


interface ThumbnailUploadProps {
   thumbnail: string; 
   uploading: boolean; 
   onUpload: (file: File) => void; 
   onChange: (url: string) => void; 
}

const ThumbnailUpload = ({thumbnail, uploading, onUpload, onChange}: ThumbnailUploadProps) => {
  return (
    <div className="space-y-4">
        <h2>Cover & Thumbnail</h2>

        {thumbnail ? (
            <div className="relative aspect-video w-full rounded-lg overflow-hidden border border-zinc-200 group bg-secondary/5">
                <img src={thumbnail} alt="Course cover" className="w-full h-full object-cover"/>
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                   <button type="button" onClick={()=> onChange("")} className="bg-red-600 rounded-full text-white">
                    <XIcon className="size-10 p-3"/></button> 
                </div>
            </div>
            ) : (
                <label className="upload-zone">
                    <UploadCloudIcon className="w-8 h-8 text-primary mb-2"/>
                    <span className="text-xs font-semibold text-secondary">{uploading ? "Uploading thumbnail..." : "Upload Cover Image"}</span>
                    <span className="text-[11px] text-secondary/45 mt-1">PNG, JPG or WebP up to 10MB</span>
                    <input type="file" accept="image/*" disabled={uploading} className="hidden" onChange={(e) => { const file = e.target.files?.[0]; if (file) onUpload(file); }} />
                </label>
            )}

            <div>
                <label className="block text-[11px] font-medium text-secondary/65 mb-1">Image URL</label>
                <input type="text" value={thumbnail} onChange={(e) => onChange(e.target.value)}
                    placeholder="Image Url" className="w-full px-3 py-1.5 bg-zinc-50 border border-zinc-200 rounded-lg text-xs placeholder-zinc-400 focus:outline-hidden focus:border-primary"/>
            </div>
      
    </div>
  )
}

export default ThumbnailUpload
