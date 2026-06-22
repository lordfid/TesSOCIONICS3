import * as React from "react";
import { Upload, Camera, Trash2 } from "lucide-react";

interface ImageUploaderProps {
  imageSrc: string | null;
  onImageChange: (src: string | null) => void;
}

export function ImageUploader({ imageSrc, onImageChange }: ImageUploaderProps) {
  const [isDragActive, setIsDragActive] = React.useState(false);
  const fileInputRef = React.useRef<HTMLInputElement | null>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setIsDragActive(true);
    } else if (e.type === "dragleave") {
      setIsDragActive(false);
    }
  };

  const processFile = (file: File) => {
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          onImageChange(event.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  return (
    <div id="image-uploader-container" className="flex flex-col items-center justify-center space-y-4">
      {imageSrc ? (
        <div id="avatar-preview-wrapper" className="relative group">
          <img
            id="avatar-preview"
            src={imageSrc}
            alt="Avatar Pengguna"
            referrerPolicy="no-referrer"
            className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover border-4 border-[#FAF8F5] shadow-md ring-4 ring-[#E0DCD3]"
          />
          <div className="absolute inset-0 bg-black/40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center space-x-3">
            <button
              id="change-photo-btn"
              type="button"
              onClick={triggerFileSelect}
              className="p-2 bg-white rounded-full text-[#3C3633] hover:bg-[#FAF8F5] transition"
              title="Ganti Foto"
            >
              <Camera className="w-5 h-5" />
            </button>
            <button
              id="delete-photo-btn"
              type="button"
              onClick={() => onImageChange(null)}
              className="p-2 bg-red-500 rounded-full text-white hover:bg-red-600 transition"
              title="Hapus Foto"
            >
              <Trash2 className="w-5 h-5" />
            </button>
          </div>
        </div>
      ) : (
        <div
          id="dropzone"
          onDragEnter={handleDrag}
          onDragOver={handleDrag}
          onDragLeave={handleDrag}
          onDrop={handleDrop}
          onClick={triggerFileSelect}
          className={`w-full max-w-sm h-48 border-2 border-dashed rounded-3xl flex flex-col items-center justify-center p-6 text-center cursor-pointer transition-all duration-300 ${
            isDragActive
              ? "border-[#D4A373] bg-[#D4A373]/5"
              : "border-[#E0DCD3] hover:border-[#D4A373] bg-white/70 hover:bg-white"
          }`}
        >
          <div className="p-4 bg-[#FAF8F5] rounded-full text-[#747264] mb-3 transition group-hover:scale-110">
            <Upload className="w-6 h-6 text-[#747264]" />
          </div>
          <span className="font-sans font-medium text-[#3C3633] text-sm md:text-base">
            Unggah Foto Profil (Opsional)
          </span>
          <span className="font-sans text-xs text-[#747264] mt-1">
            Seret & taruh foto ke sini, atau klik untuk memilih file
          </span>
          <span className="text-[10px] text-gray-400 mt-2">
            Maksimal file gambar: 5MB. Diproses lokal di browser Anda.
          </span>
        </div>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />
    </div>
  );
}
