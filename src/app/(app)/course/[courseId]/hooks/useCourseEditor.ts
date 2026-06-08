import { useState, useEffect } from "react";
import { courseApi } from "@/app/api/apiClient";
import toast from "react-hot-toast";
import type { ICourse } from "@/types/course.interface";

interface UploadedImage {
    file: File;
    preview: string;
}

export const useCourseEditor = (course: ICourse, onCourseUpdate?: (updatedCourse: ICourse) => void) => {
    // Display state
    const [displayImageUrl, setDisplayImageUrl] = useState<string | null>(course.imageUrl || null);
    const [displayTitle, setDisplayTitle] = useState<string>(course.title || "");
    const [displayDescription, setDisplayDescription] = useState<string>(course.description || "");

    // Form state
    const [uploadedImage, setUploadedImage] = useState<UploadedImage | null>(null);
    const [courseName, setCourseName] = useState<string>(course.title || "");
    const [courseDescription, setCourseDescription] = useState<string>(course.description || "");
    const [loading, setLoading] = useState(false);
    const [uploadingImage, setUploadingImage] = useState(false);
    const [imageToDelete, setImageToDelete] = useState(false);

    // Sync with course prop
    useEffect(() => {
        setDisplayImageUrl(course.imageUrl || null);
        setDisplayTitle(course.title || "");
        setDisplayDescription(course.description || "");
        setCourseName(course.title || "");
        setCourseDescription(course.description || "");
        setUploadedImage(null);
        setImageToDelete(false);
    }, [course]);

    const updateCourseText = async () => {
        const response = await courseApi.patch(`/update/${course.id}`, {
            title: courseName,
            description: courseDescription,
            deleteImage: imageToDelete && !uploadedImage
        });
        return response.data;
    };

    const updateCourseImage = async () => {
        if (!uploadedImage) return null;

        const formData = new FormData();
        formData.append('image', uploadedImage.file);

        const response = await courseApi.patch(`/update/${course.id}/image`, formData);
        return response.data;
    };

    const handleImageRemove = () => {
        if (uploadedImage) {
            URL.revokeObjectURL(uploadedImage.preview);
            setUploadedImage(null);
        } else {
            setImageToDelete(true);
        }
    };

    const resetForm = () => {
        setCourseName(displayTitle);
        setCourseDescription(displayDescription);
        setUploadedImage(null);
        setImageToDelete(false);
    };

    const handleSubmit = async () => {
        if (!courseName.trim() || !courseDescription.trim()) {
            toast.error("Заполните название и описание курса");
            return;
        }

        setLoading(true);

        try {
            let updatedCourseData = null;

            const textChanged = courseName !== displayTitle || courseDescription !== displayDescription;
            const hasNewImage = !!uploadedImage;
            const needDeleteImage = imageToDelete && !hasNewImage && displayImageUrl;

            if (textChanged || needDeleteImage) {
                updatedCourseData = await updateCourseText();
            }

            if (hasNewImage) {
                setUploadingImage(true);
                updatedCourseData = await updateCourseImage();
            }

            if (!textChanged && !hasNewImage && !needDeleteImage) {
                toast.error("Нет изменений для сохранения");
                return null;
            }

            if (!updatedCourseData) {
                throw new Error("No data returned from server");
            }

            toast.success("Курс успешно обновлен!");

            setDisplayImageUrl(updatedCourseData.imageUrl || null);
            setDisplayTitle(updatedCourseData.title);
            setDisplayDescription(updatedCourseData.description);
            setUploadedImage(null);
            setImageToDelete(false);

            if (onCourseUpdate) {
                onCourseUpdate(updatedCourseData);
            }

            return updatedCourseData;

        } catch (err) {
            console.error('Error updating course:', err);
            toast.error("Ошибка при обновлении курса");
            return null;
        } finally {
            setLoading(false);
            setUploadingImage(false);
        }
    };

    const editImageUrl = uploadedImage?.preview || (imageToDelete ? null : displayImageUrl);
    const isImageUploading = loading && uploadingImage;

    return {
        // Display state
        displayImageUrl,
        displayTitle,
        displayDescription,
        // Form state
        courseName,
        courseDescription,
        uploadedImage,
        editImageUrl,
        loading,
        isImageUploading,
        // Setters
        setCourseName,
        setCourseDescription,
        setUploadedImage,
        // Handlers
        handleImageRemove,
        resetForm,
        handleSubmit
    };
};