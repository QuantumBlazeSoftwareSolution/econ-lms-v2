"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Trash2, Video, FileText, Loader2, Save, X, ExternalLink } from "lucide-react";
import { upsertPremiumResource, deletePremiumResource } from "@/lib/actions/premium-courses";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";

interface ResourceManagerProps {
    course: any;
    onClose: () => void;
}

export function ResourceManager({ course, onClose }: ResourceManagerProps) {
    const [isLoading, setIsLoading] = useState(false);
    const [editingResource, setEditingResource] = useState<any>(null);
    const [formData, setFormData] = useState({
        id: null,
        courseId: course.id,
        title: "",
        description: "",
        type: "video" as "video" | "pdf",
        url: "",
        thumbnailUrl: "",
        order: 0,
        duration: "",
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            const result = await upsertPremiumResource(formData);
            if (result.success) {
                toast.success(formData.id ? "Resource updated" : "Resource added");
                setEditingResource(null);
                setFormData({
                    id: null,
                    courseId: course.id,
                    title: "",
                    description: "",
                    type: "video",
                    url: "",
                    thumbnailUrl: "",
                    order: 0,
                    duration: "",
                });
                // Note: revalidatePath in action will refresh data if used with server components,
                // but since we are in a client dialog, the parent will need to refetch if not handled.
                // For now, assume page refresh or parent state update.
            } else {
                toast.error(result.error || "Failed to save resource");
            }
        } catch (error) {
            toast.error("An error occurred");
        } finally {
            setIsLoading(false);
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm("Are you sure?")) return;
        const result = await deletePremiumResource(id);
        if (result.success) {
            toast.success("Resource removed");
        } else {
            toast.error("Failed to delete");
        }
    };

    const startEdit = (resource: any) => {
        setEditingResource(resource);
        setFormData({
            id: resource.id,
            courseId: course.id,
            title: resource.title,
            description: resource.description || "",
            type: resource.type,
            url: resource.url,
            thumbnailUrl: resource.thumbnailUrl || "",
            order: resource.order,
            duration: resource.duration || "",
        });
    };

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900">{course.title}</h2>
                    <p className="text-gray-500 text-sm">Manage course videos and materials</p>
                </div>
                <Button variant="ghost" onClick={onClose} size="icon" className="rounded-lg">
                    <X className="w-5 h-5" />
                </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Form Section */}
                <div className="space-y-6">
                    <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
                        <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
                            {editingResource ? <Save className="w-5 h-5 text-[#D4AF37]" /> : <Plus className="w-5 h-5 text-[#D4AF37]" />}
                            {editingResource ? "Edit Resource" : "Add New Resource"}
                        </h3>
                        
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="flex gap-2 p-1 bg-white border border-gray-200 rounded-lg mb-4">
                                <button
                                    type="button"
                                    onClick={() => setFormData({ ...formData, type: "video" })}
                                    className={`flex-1 py-2 px-4 rounded-md text-xs font-bold transition-all flex items-center justify-center gap-2 ${formData.type === 'video' ? 'bg-[#1a1a1a] text-[#D4AF37]' : 'text-gray-500 hover:bg-gray-50'}`}
                                >
                                    <Video className="w-4 h-4" />
                                    Video
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setFormData({ ...formData, type: "pdf" })}
                                    className={`flex-1 py-2 px-4 rounded-md text-xs font-bold transition-all flex items-center justify-center gap-2 ${formData.type === 'pdf' ? 'bg-[#1a1a1a] text-[#D4AF37]' : 'text-gray-500 hover:bg-gray-50'}`}
                                >
                                    <FileText className="w-4 h-4" />
                                    PDF/Doc
                                </button>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold text-gray-500 uppercase">Title</label>
                                <Input
                                    value={formData.title}
                                    onChange={e => setFormData({ ...formData, title: e.target.value })}
                                    placeholder="e.g. Introduction to Macroeconomics"
                                    required
                                    className="rounded-lg h-11"
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold text-gray-500 uppercase">URL (Vimeo/YouTube/S3)</label>
                                <Input
                                    value={formData.url}
                                    onChange={e => setFormData({ ...formData, url: e.target.value })}
                                    placeholder="https://..."
                                    required
                                    className="rounded-lg h-11"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-gray-500 uppercase">Duration/Size</label>
                                    <Input
                                        value={formData.duration}
                                        onChange={e => setFormData({ ...formData, duration: e.target.value })}
                                        placeholder="e.g. 15:30 or 2.5 MB"
                                        className="rounded-lg h-11"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-gray-500 uppercase">Display Order</label>
                                    <Input
                                        type="number"
                                        value={formData.order}
                                        onChange={e => setFormData({ ...formData, order: parseInt(e.target.value) })}
                                        className="rounded-lg h-11"
                                    />
                                </div>
                            </div>

                            <div className="flex gap-2 pt-2">
                                <Button disabled={isLoading} className="flex-1 bg-[#1a1a1a] hover:bg-black text-[#D4AF37] font-bold rounded-lg h-11">
                                    {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : (editingResource ? "Save Changes" : "Add to Course")}
                                </Button>
                                {editingResource && (
                                    <Button type="button" variant="outline" onClick={() => setEditingResource(null)} className="h-11 rounded-lg">
                                        Cancel
                                    </Button>
                                )}
                            </div>
                        </form>
                    </div>
                </div>

                {/* List Section */}
                <div className="space-y-4">
                    <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                        <Video className="w-5 h-5 text-gray-400" />
                        Current Content
                    </h3>
                    
                    <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
                        {course.resources?.map((resource: any) => (
                            <div 
                                key={resource.id}
                                className="group bg-white p-4 rounded-xl border border-gray-100 flex items-center justify-between hover:border-[#D4AF37]/30 transition-all"
                            >
                                <div className="flex items-center gap-4">
                                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${resource.type === 'video' ? 'bg-blue-50 text-blue-600' : 'bg-red-50 text-red-600'}`}>
                                        {resource.type === 'video' ? <Video className="w-5 h-5" /> : <FileText className="w-5 h-5" />}
                                    </div>
                                    <div>
                                        <h4 className="text-sm font-bold text-gray-900 group-hover:text-[#D4AF37] transition-colors">{resource.title}</h4>
                                        <div className="flex items-center gap-3 text-[10px] text-gray-400 font-medium uppercase mt-1">
                                            <span>Order: {resource.order}</span>
                                            {resource.duration && <span>• {resource.duration}</span>}
                                        </div>
                                    </div>
                                </div>
                                
                                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <Button 
                                        size="icon" 
                                        variant="ghost" 
                                        onClick={() => startEdit(resource)}
                                        className="w-8 h-8 rounded-lg hover:text-[#D4AF37]"
                                    >
                                        <X className="w-4 h-4 rotate-45" />
                                    </Button>
                                    <Button 
                                        size="icon" 
                                        variant="ghost" 
                                        onClick={() => handleDelete(resource.id)}
                                        className="w-8 h-8 rounded-lg hover:text-red-500"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </Button>
                                </div>
                            </div>
                        ))}
                        
                        {(!course.resources || course.resources.length === 0) && (
                            <div className="text-center py-12 border-2 border-dashed border-gray-100 rounded-xl">
                                <p className="text-gray-400 text-sm">No resources added yet</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
