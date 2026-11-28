import { useEffect, useRef, useState, type FormEvent } from "react";
import { CheckCircle2, Paperclip } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { enquiryCategories } from "@/data/company";
import { enquirySchema, type Enquiry } from "@/lib/enquiry";

type Errors = Partial<Record<keyof Enquiry, string>>;

const empty: Enquiry = {
  fullName: "",
  email: "",
  phone: "",
  projectType: "",
  projectLocation: "",
  budget: "",
  timeline: "",
  message: "",
};

const fieldClass = "min-w-0 w-full h-12 rounded-xl border-input bg-card/60 placeholder:text-muted-foreground/60";

export function EnquiryForm() {
  const [values, setValues] = useState<Enquiry>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState<string | null>(null);
  const [fileName, setFileName] = useState("");
  const successRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!submitted) return;
    successRef.current?.focus({ preventScroll: true });
    successRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [submitted]);

  const set = (key: keyof Enquiry) => (value: string) => setValues((current) => ({ ...current, [key]: value }));

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    const result = enquirySchema.safeParse(values);
    if (!result.success) {
      const next: Errors = {};
      for (const issue of result.error.issues) {
        const key = issue.path[0] as keyof Enquiry;
        if (!next[key]) next[key] = issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    setSubmitted(result.data.fullName);
    setValues(empty);
    setFileName("");
  }

  if (submitted) {
    return (
      <div ref={successRef} tabIndex={-1} className="glass animate-rise rounded-2xl p-8 outline-none md:p-12" role="status">
        <CheckCircle2 className="size-8 text-primary" />
        <h2 className="display mt-6 wrap-break-word text-3xl sm:text-4xl text-foreground">Thank you, {submitted}.</h2>
        <p className="mt-4 max-w-lg leading-relaxed text-muted-foreground">
          Your enquiry passed validation. This preview does not send or store your details or files.
        </p>
        <Button variant="outline" className="mt-8 h-auto min-h-11 whitespace-normal rounded-full py-3" onClick={() => setSubmitted(null)}>Submit another enquiry</Button>
      </div>
    );
  }

  const text = (key: keyof Enquiry, label: string, options: { required?: boolean; type?: string; placeholder?: string } = {}) => (
    <div className="min-w-0 space-y-2">
      <Label htmlFor={key} className="text-xs font-normal tracking-wide text-muted-foreground">
        {label}{options.required ? <span className="text-primary"> *</span> : <span className="text-muted-foreground/60"> (optional)</span>}
      </Label>
      <Input
        id={key}
        type={options.type ?? "text"}
        value={values[key] ?? ""}
        placeholder={options.placeholder}
        onChange={(event) => set(key)(event.target.value)}
        aria-invalid={!!errors[key]}
        aria-describedby={errors[key] ? `${key}-error` : undefined}
        className={fieldClass}
      />
      {errors[key] && <p id={`${key}-error`} className="text-xs text-destructive">{errors[key]}</p>}
    </div>
  );

  return (
    <form onSubmit={onSubmit} noValidate className="glass rounded-2xl p-4 sm:p-6 md:p-9">
      <p className="eyebrow">Project Enquiry Form</p>
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {text("fullName", "Full Name", { required: true, placeholder: "Your full name" })}
        {text("email", "Email Address", { required: true, type: "email", placeholder: "you@example.com" })}
        {text("phone", "Phone Number", { required: true, type: "tel", placeholder: "+91" })}
        <div className="min-w-0 space-y-2">
          <Label htmlFor="projectType" className="text-xs font-normal tracking-wide text-muted-foreground">Project Type<span className="text-primary"> *</span></Label>
          <Select value={values.projectType} onValueChange={set("projectType")}>
            <SelectTrigger id="projectType" aria-invalid={!!errors.projectType} aria-describedby={errors.projectType ? "projectType-error" : undefined} className={fieldClass}>
              <SelectValue placeholder="Select a project type" />
            </SelectTrigger>
            <SelectContent>
              {enquiryCategories.map((category) => <SelectItem key={category} value={category}>{category}</SelectItem>)}
            </SelectContent>
          </Select>
          {errors.projectType && <p id="projectType-error" className="text-xs text-destructive">{errors.projectType}</p>}
        </div>
        {text("projectLocation", "Project Location", { required: true, placeholder: "City, state" })}
        {text("budget", "Project Budget", { placeholder: "Your estimated budget" })}
        {text("timeline", "Project Timeline", { placeholder: "When would you like to start?" })}
        <div className="min-w-0 space-y-2 md:col-span-2">
          <Label htmlFor="attachment" className="text-xs font-normal tracking-wide text-muted-foreground">File Upload <span className="text-muted-foreground/60">(optional)</span></Label>
          <Input
            id="attachment"
            type="file"
            accept=".pdf,.jpg,.jpeg,.png,.dwg"
            onChange={(event) => setFileName(event.target.files?.[0]?.name ?? "")}
            className="h-auto rounded-xl border-input bg-card/60 py-2.5 file:mr-4 file:rounded-full file:border-0 file:bg-secondary file:px-4 file:py-2 file:text-secondary-foreground"
          />
          <p className="flex items-center gap-2 break-all text-xs text-muted-foreground"><Paperclip className="size-3.5 shrink-0" />{fileName || "Attach a brief, plan or reference image."}</p>
        </div>
        <div className="min-w-0 space-y-2 md:col-span-2">
          <Label htmlFor="message" className="text-xs font-normal tracking-wide text-muted-foreground">Project Details or Message<span className="text-primary"> *</span></Label>
          <Textarea
            id="message"
            rows={6}
            value={values.message}
            placeholder="Tell us about the site, your needs and what you want to create."
            onChange={(event) => set("message")(event.target.value)}
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? "message-error" : undefined}
            className="rounded-xl border-input bg-card/60"
          />
          {errors.message && <p id="message-error" className="text-xs text-destructive">{errors.message}</p>}
        </div>
      </div>
      <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-hairline pt-6 sm:flex-row sm:items-center">
        <p className="max-w-sm text-xs leading-relaxed text-muted-foreground">Fields marked * are required. Preview only: details and files are not sent or stored.</p>
        <Button type="submit" variant="sand" size="xl" className="w-full shrink-0 sm:w-auto">Submit Enquiry</Button>
      </div>
    </form>
  );
}
