"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Save, X } from "lucide-react";
import { upsertPremiumCourse } from "@/lib/actions/premium-courses";
import { toast } from "sonner";

interface CourseFormProps {
    course?: any;
    onSuccess: () => void;
    onCancel: () => void;
}

export function CourseForm({ course, onSuccess, onCancel }: CourseFormProps) {
    const [isLoading, setIsLoading] = useState(false);
    const [formData, setFormData] = useState({
        id: course?.id || null,
        title: course?.title || "",
        description: course?.description || "",
        price: course?.price || 0,
        oldPrice: course?.oldPrice || 0,
        imageUrl: course?.imageUrl || "",
        teacherName: course?.teacherName || "Krishan Kasthuriarachchi",
        duration: course?.duration || "30 days access",
        isActive: course?.isActive ?? true,
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            const result = await upsertPremiumCourse(formData);
            if (result.success) {
                toast.success(course ? "Course updated" : "Course created");
                onSuccess();
            } else {
                toast.error(result.error || "Something went wrong");
            }
        } catch (error) {
            toast.error("Failed to save course");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-4">
                <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">Course Title</label>
                    <Input
                        value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        placeholder="e.g. Economics Masterclass 2025"
                        required
                        className="rounded-lg"
                    />
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">Description</label>
                    <Textarea
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        placeholder="Detailed course description..."
                        required
                        className="rounded-lg min-h-[100px]"
                    />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700">Price (LKR)</label>
                        <Input
                            type="number"
                            value={formData.price}
                            onChange={(e) => setFormData({ ...formData, price: parseInt(e.target.value) })}
                            required
                            className="rounded-lg"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700">Old Price (Optional)</label>
                        <Input
                            type="number"
                            value={formData.oldPrice}
                            onChange={(e) => setFormData({ ...formData, oldPrice: parseInt(e.target.value) })}
                            className="rounded-lg"
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">Image URL</label>
                    <Input
                        value={formData.imageUrl}
                        onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                        placeholder="https://..."
                        className="rounded-lg"
                    />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700">Teacher Name</label>
                        <Input
                            value={formData.teacherName}
                            onChange={(e) => setFormData({ ...formData, teacherName: e.target.value })}
                            className="rounded-lg"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700">Access Duration</label>
                        <Input
                            value={formData.duration}
                            onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                            className="rounded-lg"
                        />
                    </div>
                </div>
            </div>

            <div className="flex justify-end gap-3 pt-4">
                <Button type="button" variant="outline" onClick={onCancel} className="rounded-lg">
                    Cancel
                </Button>
                <Button disabled={isLoading} className="bg-[#1a1a1a] hover:bg-black text-[#D4AF37] font-bold rounded-lg min-w-[120px]">
                    {isLoading ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                        <span className="flex items-center gap-2">
                            <Save className="w-4 h-4" />
                            {course ? "Update Course" : "Create Course"}
                        </span>
                    )}
                </Button>
            </div>
        </form>
    );
}
