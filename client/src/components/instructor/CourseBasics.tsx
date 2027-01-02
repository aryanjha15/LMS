import type { FormState } from "../../pages/CourseEditor";

interface FieldProps {
    label: string;
    children: React.ReactNode;
    hint?: string;

}


const Field = ({ label, children, hint}: FieldProps) => (
      <div>
           <label className="block text-sm mb-2">{label}</label>
           {children}
           {hint && <span className="text-xs text-secondary/45 mt-1 block">{hint}</span>}
      </div>
)
interface CourseBasicsProps {
    form: FormState;
    onChange: <K extends keyof FormState>(key: K, value: FormState[K]) => void
}


const CourseBasics = ({form, onChange}: CourseBasicsProps) => {
  return (
    <div className="space-y-5">
        <h2>General Information</h2>

        <Field label="Course Title">
            <input type="text" required value={form.title} onChange={(e) => onChange("title", e.target.value)} placeholder="e.g. Modern Fullstack Architecture with React & Node" className="field-input"/>
        </Field>

         <Field label="Course Description">
            <textarea required rows={4} value={form.description} onChange={(e) => onChange("description", e.target.value)} placeholder="Describe what students will learn, project outcomes, and curriculum highlights..." className="field-textarea"/>
        </Field>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
           <Field label="Category">
            <input type="text" required value={form.category} onChange={(e) => onChange("category", e.target.value)} placeholder="e.g. Design, Mobile Development, AI" className="field-input-sm"/>
        </Field>

        <Field label="Level">
           <select value={form.level} onChange={(e)=> onChange("level", e.target.value as FormState["level"])} className="field-select">
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
           </select>
        </Field>

         <Field label="Price (USD)" hint="Set to 0 to offer for free">
            <input type="number" min="0" step="0.01" value={form.price} onChange={(e) => onChange("price", Number(e.target.value))} placeholder="0 for Free" className="field-input-sm"/>
        </Field>

        </div>
      
    </div>
  )
}

export default CourseBasics
