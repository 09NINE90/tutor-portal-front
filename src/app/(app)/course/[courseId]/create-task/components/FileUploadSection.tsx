import {FileUploadArea} from "@/app/(app)/course/[courseId]/components/FileUploadArea";

interface Props {
    files: File[];
    onChange: (files: File[]) => void;
    maxFiles?: number;
    disabled?: boolean;
}

const FileUploadSection = ({
                               files,
                               onChange,
                               maxFiles = 5,
                               disabled = false
                           }: Props) => {

    const handleFilesChange = (fileList: FileList) => {
        const selectedFiles = Array.from(fileList);
        const newFiles = [...files, ...selectedFiles].slice(0, maxFiles);
        onChange(newFiles);
    };

    const handleRemoveFile = (indexToRemove: number) => {
        const newFiles = files.filter((_, index) => index !== indexToRemove);
        onChange(newFiles);
    };

    return (
        <FileUploadArea
            files={files}
            onFilesChange={handleFilesChange}
            onRemoveFile={handleRemoveFile}
            maxFiles={5}
            disabled={disabled}
        />
    );
}

export default FileUploadSection;