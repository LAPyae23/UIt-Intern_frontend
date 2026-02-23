import { useRef, useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { resumeBuilderSchema, type ResumeBuilderSchemaType } from '@/lib/resumeSchema';
import type { ResumeFormValues } from '@/types/resume';
import { ResumePreviewProfessional } from '@/components/resume/ResumePreviewProfessional';
import { ResumePreviewCreative } from '@/components/resume/ResumePreviewCreative';
import { ResumePreviewJapanese } from '@/components/resume/ResumePreviewJapanese';
import { ResumePreviewKorean } from '@/components/resume/ResumePreviewKorean';
import { toast } from 'sonner';
import { Download, Plus, Trash2 } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toPng } from 'html-to-image';
import jsPDF from 'jspdf';

const defaultPersonalInfo = {
  fullName: '',
  email: '',
  phone: '',
  location: '',
  linkedin: '',
  website: '',
  birthDate: '',
  gender: '',
  address: '',
  photo: '',
};

const defaultEducationItem = {
  school: '',
  degree: '',
  major: '',
  startDate: '',
  endDate: '',
  description: '',
};

const defaultExperienceItem = {
  company: '',
  role: '',
  startDate: '',
  endDate: '',
  description: '',
};

const defaultProjectItem = {
  name: '',
  description: '',
  url: '',
};

const defaultItpecCert = { name: '', level: '' };

const defaultValues: ResumeFormValues = {
  personalInfo: defaultPersonalInfo,
  professionalSummary: '',
  education: [defaultEducationItem],
  experience: [defaultExperienceItem],
  projects: [defaultProjectItem],
  skills: [],
  certifications: [],
  itpecEnabled: false,
  itpecCerts: [defaultItpecCert],
};

export default function ResumeBuilder() {
  const previewRef = useRef<HTMLDivElement>(null);
  const [template, setTemplate] = useState<'professional' | 'creative' | 'japanese' | 'korean'>('professional');
  const [skillsInput, setSkillsInput] = useState('');
  const [certInput, setCertInput] = useState('');

  const form = useForm<ResumeBuilderSchemaType>({
    resolver: zodResolver(resumeBuilderSchema),
    defaultValues: defaultValues as ResumeBuilderSchemaType,
  });

  const { watch, setValue, register, formState: { errors } } = form;
  const formData = watch();

  const handleDownloadPdf = async () => {
    const el = previewRef.current;
    if (!el) {
      toast.error('Preview not ready. Please try again.');
      return;
    }
    try {
      const dataUrl = await toPng(el, {
        quality: 1,
        pixelRatio: 2,
        backgroundColor: '#ffffff',
        cacheBust: true,
        style: { width: '210mm', minHeight: '297mm' },
      });
      const pdf = new jsPDF({ unit: 'mm', format: 'a4' });
      const imgWidth = 210;
      const pageHeight = 297;
      const imgHeight = (el.offsetHeight * imgWidth) / el.offsetWidth;
      let heightLeft = imgHeight;
      let position = 0;
      pdf.addImage(dataUrl, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;
      while (heightLeft > 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(dataUrl, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }
      pdf.save('resume.pdf');
      toast.success('Resume downloaded as PDF');
    } catch (err) {
      console.error(err);
      toast.error('Failed to generate PDF. Please try again.');
    }
  };

  const addEducation = () => setValue('education', [...formData.education, defaultEducationItem]);
  const removeEducation = (i: number) => {
    if (formData.education.length > 1) {
      setValue('education', formData.education.filter((_, idx) => idx !== i));
    }
  };

  const addExperience = () => setValue('experience', [...formData.experience, defaultExperienceItem]);
  const removeExperience = (i: number) => {
    if (formData.experience.length > 1) {
      setValue('experience', formData.experience.filter((_, idx) => idx !== i));
    }
  };

  const addProject = () => setValue('projects', [...formData.projects, defaultProjectItem]);
  const removeProject = (i: number) => {
    if (formData.projects.length > 1) {
      setValue('projects', formData.projects.filter((_, idx) => idx !== i));
    }
  };

  const addSkill = () => {
    const s = skillsInput.trim();
    if (s && !formData.skills.includes(s)) {
      setValue('skills', [...formData.skills, s]);
      setSkillsInput('');
    }
  };

  const removeSkill = (i: number) => setValue('skills', formData.skills.filter((_, idx) => idx !== i));

  const addCertification = () => {
    const c = certInput.trim();
    if (c && !formData.certifications.includes(c)) {
      setValue('certifications', [...formData.certifications, c]);
      setCertInput('');
    }
  };

  const removeCertification = (i: number) => setValue('certifications', formData.certifications.filter((_, idx) => idx !== i));

  const addItpecCert = () => setValue('itpecCerts', [...formData.itpecCerts, defaultItpecCert]);

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = () => setValue('personalInfo.photo', reader.result as string);
      reader.readAsDataURL(file);
    }
  };
  const removeItpecCert = (i: number) => {
    if (formData.itpecCerts.length > 1) {
      setValue('itpecCerts', formData.itpecCerts.filter((_, idx) => idx !== i));
    }
  };

  const resumeData: ResumeFormValues = {
    ...formData,
    personalInfo: formData.personalInfo ?? defaultPersonalInfo,
    skills: formData.skills ?? [],
    certifications: formData.certifications ?? [],
    itpecCerts: formData.itpecCerts ?? [],
  };

  return (
    <DashboardLayout title="Resume Builder" subtitle="Create and export your resume as PDF">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Form */}
        <Card>
          <CardHeader>
            <CardTitle>Your Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6 max-h-[calc(100vh-220px)] overflow-y-auto">
            {/* Personal Info */}
            <div className="space-y-4">
              <h3 className="font-semibold">Personal Information</h3>
              <div className="grid gap-2">
                <Label>Full Name</Label>
                <Input {...register('personalInfo.fullName')} placeholder="John Doe" />
                {errors.personalInfo?.fullName && <p className="text-sm text-destructive">{errors.personalInfo.fullName.message}</p>}
              </div>
              <div className="grid gap-2">
                <Label>Email</Label>
                <Input {...register('personalInfo.email')} type="email" placeholder="john@example.com" />
                {errors.personalInfo?.email && <p className="text-sm text-destructive">{errors.personalInfo.email.message}</p>}
              </div>
              <div className="grid gap-2">
                <Label>Phone</Label>
                <Input {...register('personalInfo.phone')} placeholder="+95 9 123 456 789" />
              </div>
              <div className="grid gap-2">
                <Label>Location</Label>
                <Input {...register('personalInfo.location')} placeholder="Yangon, Myanmar" />
              </div>
              <div className="grid gap-2">
                <Label>LinkedIn (optional)</Label>
                <Input {...register('personalInfo.linkedin')} placeholder="linkedin.com/in/username" />
              </div>
              <div className="grid gap-2">
                <Label>Website (optional)</Label>
                <Input {...register('personalInfo.website')} placeholder="https://..." />
              </div>
              <div className="grid gap-2">
                <Label>Birth Date (optional, for Japanese/Korean formats)</Label>
                <Input {...register('personalInfo.birthDate')} type="date" placeholder="YYYY-MM-DD" />
              </div>
              <div className="grid gap-2">
                <Label>Gender (optional)</Label>
                <Select
                  value={formData.personalInfo?.gender ?? ''}
                  onValueChange={(v) => setValue('personalInfo.gender', v)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select gender" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Male">Male</SelectItem>
                    <SelectItem value="Female">Female</SelectItem>
                    <SelectItem value="Other">Other</SelectItem>
                    <SelectItem value="男">男 (Male)</SelectItem>
                    <SelectItem value="女">女 (Female)</SelectItem>
                    <SelectItem value="남">남 (Male)</SelectItem>
                    <SelectItem value="여">여 (Female)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label>Address (optional, full address for Asian formats)</Label>
                <Input {...register('personalInfo.address')} placeholder="Full street address" />
              </div>
              <div className="grid gap-2">
                <Label>Photo (optional, for Japanese/Korean formats)</Label>
                <div className="flex gap-2">
                  <Input type="file" accept="image/*" onChange={handlePhotoChange} className="cursor-pointer flex-1" />
                  {formData.personalInfo?.photo && (
                    <Button type="button" variant="outline" size="sm" onClick={() => setValue('personalInfo.photo', '')}>
                      Clear
                    </Button>
                  )}
                </div>
              </div>
            </div>

            {/* Professional Summary */}
            <div className="space-y-2">
              <Label>Professional Summary</Label>
              <Textarea {...register('professionalSummary')} rows={4} placeholder="Brief overview of your experience and goals..." />
            </div>

            {/* Education */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="font-semibold">Education</h3>
                <Button type="button" variant="outline" size="sm" onClick={addEducation}>
                  <Plus className="h-4 w-4 mr-1" /> Add
                </Button>
              </div>
              {formData.education.map((_, i) => (
                <div key={i} className="p-4 border rounded-lg space-y-2">
                  <div className="flex justify-end">
                    <Button type="button" variant="ghost" size="icon" onClick={() => removeEducation(i)}>
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                  <Input {...register(`education.${i}.school`)} placeholder="School" />
                  <div className="grid grid-cols-2 gap-2">
                    <Input {...register(`education.${i}.degree`)} placeholder="Degree" />
                    <Input {...register(`education.${i}.major`)} placeholder="Major" />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <Input {...register(`education.${i}.startDate`)} placeholder="Start (e.g. 2020)" />
                    <Input {...register(`education.${i}.endDate`)} placeholder="End (e.g. 2024)" />
                  </div>
                  <Textarea {...register(`education.${i}.description`)} placeholder="Description (optional)" rows={2} />
                </div>
              ))}
            </div>

            {/* Experience */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="font-semibold">Experience</h3>
                <Button type="button" variant="outline" size="sm" onClick={addExperience}>
                  <Plus className="h-4 w-4 mr-1" /> Add
                </Button>
              </div>
              {formData.experience.map((_, i) => (
                <div key={i} className="p-4 border rounded-lg space-y-2">
                  <div className="flex justify-end">
                    <Button type="button" variant="ghost" size="icon" onClick={() => removeExperience(i)}>
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                  <Input {...register(`experience.${i}.company`)} placeholder="Company" />
                  <Input {...register(`experience.${i}.role`)} placeholder="Role" />
                  <div className="grid grid-cols-2 gap-2">
                    <Input {...register(`experience.${i}.startDate`)} placeholder="Start" />
                    <Input {...register(`experience.${i}.endDate`)} placeholder="End" />
                  </div>
                  <Textarea {...register(`experience.${i}.description`)} placeholder="Description" rows={3} />
                </div>
              ))}
            </div>

            {/* Projects */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="font-semibold">Projects</h3>
                <Button type="button" variant="outline" size="sm" onClick={addProject}>
                  <Plus className="h-4 w-4 mr-1" /> Add
                </Button>
              </div>
              {formData.projects.map((_, i) => (
                <div key={i} className="p-4 border rounded-lg space-y-2">
                  <div className="flex justify-end">
                    <Button type="button" variant="ghost" size="icon" onClick={() => removeProject(i)}>
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                  <Input {...register(`projects.${i}.name`)} placeholder="Project name" />
                  <Input {...register(`projects.${i}.url`)} placeholder="URL (optional)" />
                  <Textarea {...register(`projects.${i}.description`)} placeholder="Description" rows={2} />
                </div>
              ))}
            </div>

            {/* Skills */}
            <div className="space-y-2">
              <Label>Skills</Label>
              <div className="flex gap-2">
                <Input
                  value={skillsInput}
                  onChange={(e) => setSkillsInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addSkill())}
                  placeholder="Add skill and press Enter"
                />
                <Button type="button" variant="outline" onClick={addSkill}>Add</Button>
              </div>
              <div className="flex flex-wrap gap-2 mt-2">
                {(formData.skills ?? []).map((s, i) => (
                  <span key={i} className="px-2 py-1 bg-muted rounded text-sm flex items-center gap-1">
                    {s}
                    <button type="button" onClick={() => removeSkill(i)} className="text-destructive hover:underline">×</button>
                  </span>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div className="space-y-2">
              <Label>Certifications</Label>
              <div className="flex gap-2">
                <Input
                  value={certInput}
                  onChange={(e) => setCertInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addCertification())}
                  placeholder="Add certification"
                />
                <Button type="button" variant="outline" onClick={addCertification}>Add</Button>
              </div>
              <ul className="list-disc list-inside text-sm">
                {(formData.certifications ?? []).map((c, i) => (
                  <li key={i} className="flex items-center gap-2">
                    {c}
                    <button type="button" onClick={() => removeCertification(i)} className="text-destructive hover:underline text-xs">Remove</button>
                  </li>
                ))}
              </ul>
            </div>

            {/* ITPEC */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Switch
                  checked={formData.itpecEnabled}
                  onCheckedChange={(v) => setValue('itpecEnabled', v)}
                />
                <Label>Include ITPEC certifications</Label>
              </div>
              {formData.itpecEnabled && (
                <>
                  <Button type="button" variant="outline" size="sm" onClick={addItpecCert}>
                    <Plus className="h-4 w-4 mr-1" /> Add ITPEC
                  </Button>
                  {formData.itpecCerts.map((_, i) => (
                    <div key={i} className="flex gap-2 items-center">
                      <Input {...register(`itpecCerts.${i}.name`)} placeholder="Certification name" />
                      <Input {...register(`itpecCerts.${i}.level`)} placeholder="Level" className="w-24" />
                      <Button type="button" variant="ghost" size="icon" onClick={() => removeItpecCert(i)}>
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>
                  ))}
                </>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Preview */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Preview</CardTitle>
            <div className="flex flex-wrap gap-2">
              <Button
                variant={template === 'professional' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setTemplate('professional')}
              >
                Professional
              </Button>
              <Button
                variant={template === 'creative' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setTemplate('creative')}
              >
                Creative
              </Button>
              <Button
                variant={template === 'japanese' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setTemplate('japanese')}
              >
                Japanese (履歴書)
              </Button>
              <Button
                variant={template === 'korean' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setTemplate('korean')}
              >
                Korean (이력서)
              </Button>
              <Button onClick={handleDownloadPdf}>
                <Download className="h-4 w-4 mr-2" />
                Export PDF
              </Button>
            </div>
          </CardHeader>
          <CardContent className="bg-slate-100 p-4 rounded-lg overflow-auto max-h-[calc(100vh-220px)] space-y-4">
            {(template === 'japanese' || template === 'korean') && (
              <div className="rounded-lg border-2 border-dashed border-primary/50 bg-primary/5 p-4">
                <p className="text-sm font-medium mb-2">
                  {template === 'japanese' ? '写真を追加' : '사진 추가'} (Add Photo for this format)
                </p>
                <div className="flex items-center gap-4">
                  {formData.personalInfo?.photo ? (
                    <>
                      <img
                        src={formData.personalInfo.photo}
                        alt="Your photo"
                        className="h-24 w-24 object-cover rounded border"
                      />
                      <div className="flex gap-2">
                        <Input
                          type="file"
                          accept="image/*"
                          onChange={handlePhotoChange}
                          className="cursor-pointer max-w-[200px]"
                          id="photo-upload-preview"
                        />
                        <Button variant="outline" size="sm" onClick={() => setValue('personalInfo.photo', '')}>
                          Clear
                        </Button>
                      </div>
                    </>
                  ) : (
                    <label className="cursor-pointer">
                      <Input
                        type="file"
                        accept="image/*"
                        onChange={handlePhotoChange}
                        className="cursor-pointer max-w-[200px]"
                        id="photo-upload-preview"
                      />
                      <p className="text-xs text-muted-foreground mt-1">Click to select a photo (JPG, PNG)</p>
                    </label>
                  )}
                </div>
              </div>
            )}
            <div ref={previewRef} className="bg-white shadow-lg">
              {template === 'professional' && <ResumePreviewProfessional data={resumeData} />}
              {template === 'creative' && <ResumePreviewCreative data={resumeData} />}
              {template === 'japanese' && <ResumePreviewJapanese data={resumeData} />}
              {template === 'korean' && <ResumePreviewKorean data={resumeData} />}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
