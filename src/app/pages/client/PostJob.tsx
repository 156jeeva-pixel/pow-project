import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Upload, X, Eye } from 'lucide-react';

export function PostJobPage() {
  const { register, handleSubmit, watch } = useForm();
  const [tags, setTags] = useState<string[]>([]);
  const [currentTag, setCurrentTag] = useState('');
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  const watchedFields = watch();

  const handleAddTag = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && currentTag.trim()) {
      e.preventDefault();
      setTags([...tags, currentTag.trim()]);
      setCurrentTag('');
    }
  };

  const removeTag = (tagToRemove: string) => {
    setTags(tags.filter(tag => tag !== tagToRemove));
  };

  const onSubmit = (data: any) => {
    console.log({ ...data, tags });
    // Handle submission
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold font-poppins">Post a New Job</h1>
        <Button variant="outline" onClick={() => setIsPreviewOpen(!isPreviewOpen)}>
          <Eye className="h-4 w-4 mr-2" />
          {isPreviewOpen ? 'Edit' : 'Preview'}
        </Button>
      </div>

      {!isPreviewOpen ? (
        <Card>
          <CardHeader>
            <CardTitle>Job Details</CardTitle>
            <CardDescription>Describe your project to attract the best talent.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-medium">Job Title</label>
                <Input placeholder="e.g. Senior React Developer for Fintech App" {...register('title', { required: true })} />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Description</label>
                <textarea 
                  className="flex min-h-[120px] w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  placeholder="Describe the problem you are solving, the scope of work, and specific deliverables."
                  {...register('description', { required: true })}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Budget ($)</label>
                  <Input type="number" placeholder="5000" {...register('budget', { required: true })} />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Deadline</label>
                  <Input type="date" {...register('deadline', { required: true })} />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Preferred Freelancer Location</label>
                <Input placeholder="e.g. Worldwide, Europe, USA" {...register('location')} />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Required Skills (Press Enter)</label>
                <Input 
                  value={currentTag} 
                  onChange={(e) => setCurrentTag(e.target.value)} 
                  onKeyDown={handleAddTag} 
                  placeholder="e.g. React, Solidity, Design" 
                />
                <div className="flex flex-wrap gap-2 mt-2">
                  {tags.map(tag => (
                    <Badge key={tag} variant="secondary" className="px-3 py-1 text-sm flex items-center gap-1">
                      {tag}
                      <X className="h-3 w-3 cursor-pointer" onClick={() => removeTag(tag)} />
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Attachments</label>
                <div className="border-2 border-dashed border-slate-300 rounded-lg p-6 flex flex-col items-center justify-center text-slate-500 cursor-pointer hover:bg-slate-50 transition-colors">
                  <Upload className="h-8 w-8 mb-2" />
                  <p className="text-sm">Click to upload or drag and drop</p>
                  <p className="text-xs">PDF, DOCX, PNG (Max 10MB)</p>
                </div>
              </div>

              <div className="pt-4">
                <Button type="submit" size="lg" className="w-full">Post Job Now</Button>
              </div>
            </form>
          </CardContent>
        </Card>
      ) : (
        <Card className="bg-slate-50/50">
          <CardHeader>
            <div className="flex justify-between items-start">
              <div>
                <CardTitle className="text-2xl">{watchedFields.title || 'Untitled Job'}</CardTitle>
                <div className="flex items-center gap-2 mt-2 text-sm text-slate-500">
                  <Badge variant="outline">Remote</Badge>
                  <span>• Posted just now</span>
                </div>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-blue-600">${watchedFields.budget || '0'}</p>
                <p className="text-sm text-slate-500">Fixed Price</p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h3 className="font-semibold mb-2">Description</h3>
              <p className="whitespace-pre-wrap text-slate-700">{watchedFields.description || 'No description provided.'}</p>
            </div>
            
            <div>
              <h3 className="font-semibold mb-2">Requirements</h3>
              <div className="flex flex-wrap gap-2">
                {tags.length > 0 ? tags.map(tag => (
                  <Badge key={tag}>{tag}</Badge>
                )) : <p className="text-sm text-slate-500">No skills specified</p>}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="font-semibold">Deadline</p>
                <p>{watchedFields.deadline || 'Not set'}</p>
              </div>
              <div>
                <p className="font-semibold">Location</p>
                <p>{watchedFields.location || 'Anywhere'}</p>
              </div>
            </div>
          </CardContent>
          <CardFooter>
            <Button className="w-full" onClick={() => console.log("Published")}>Confirm & Publish</Button>
          </CardFooter>
        </Card>
      )}
    </div>
  );
}
