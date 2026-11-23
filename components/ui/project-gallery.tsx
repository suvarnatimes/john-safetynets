import Image from "next/image";
import { Camera, MapPin } from "lucide-react";

export interface ProjectPhoto {
  src: string;
  alt: string;
  locality: string;
  caption: string;
  date?: string;
}

interface ProjectGalleryProps {
  photos?: ProjectPhoto[];
  serviceTitle?: string;
}

export function ProjectGallery({ photos, serviceTitle }: ProjectGalleryProps) {
  if (photos && photos.length > 0) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {photos.map((photo, idx) => (
          <div
            key={idx}
            className="bg-white border-2 border-slate-200 rounded-[3px] overflow-hidden shadow-xs hover:border-blue-500 transition-all"
          >
            <div className="relative aspect-[4/3] w-full bg-slate-100">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover"
              />
            </div>
            <div className="p-3 bg-white">
              <div className="flex items-center gap-1 text-[10px] font-black uppercase tracking-wider text-blue-700 mb-1">
                <MapPin className="w-3 h-3" />
                <span>{photo.locality}, Coimbatore</span>
              </div>
              <p className="text-xs font-bold text-slate-800 leading-snug line-clamp-2">
                {photo.caption}
              </p>
              {photo.date && (
                <span className="text-[10px] text-slate-400 mt-1 block font-medium">
                  Installed: {photo.date}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="bg-slate-100 border-2 border-dashed border-slate-300 rounded-[3px] p-8 sm:p-12 text-center text-slate-600">
      <Camera className="w-8 h-8 text-slate-400 mx-auto mb-2" />
      <p className="text-xs sm:text-sm font-bold text-slate-700">
        Real project photos coming soon. We are photographing completed installations in Coimbatore.
      </p>
      <p className="text-[11px] text-slate-500 font-medium mt-1">
        All images on our website are 100% genuine completed works — we do not display stock photos or unverified imagery.
      </p>
    </div>
  );
}
