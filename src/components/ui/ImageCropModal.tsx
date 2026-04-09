"use client";

import React, { useState, useCallback } from 'react';
import Cropper from 'react-easy-crop';
import getCroppedImg from '@/lib/image-utils';

interface ImageCropModalProps {
  image: string;
  onCropComplete: (croppedImage: Blob) => void;
  onCancel: () => void;
  aspect?: number;
}

export default function ImageCropModal({ image, onCropComplete, onCancel, aspect }: ImageCropModalProps) {
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<any>(null);
  const [currentAspect, setCurrentAspect] = useState(aspect || 2.5); // Default to wide aspect for logos

  const onCropChange = (crop: { x: number; y: number }) => {
    setCrop(crop);
  };

  const onZoomChange = (zoom: number) => {
    setZoom(zoom);
  };

  const onCropCompleteCallback = useCallback((croppedArea: any, croppedAreaPixels: any) => {
    setCroppedAreaPixels(croppedAreaPixels);
  }, []);

  const handleDone = async () => {
    try {
      const croppedImage = await getCroppedImg(image, croppedAreaPixels);
      if (croppedImage) {
        onCropComplete(croppedImage);
      }
    } catch (e) {
      console.error(e);
      alert("Gagal memproses gambar.");
    }
  };

  return (
    <div className="fixed inset-0 z-[300] bg-black/80 flex items-center justify-center p-4 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl w-full max-w-xl overflow-hidden flex flex-col max-h-[90vh]">
        <div className="px-6 py-4 border-b border-[#5C3D2E]/10 flex justify-between items-center">
          <h2 className="font-serif text-[1.2rem] font-bold text-[#2C1F14]">Atur Posisi Logo</h2>
          <button onClick={onCancel} className="text-[#9E8070] text-xl">&times;</button>
        </div>
        
        <div className="relative h-[400px]" style={{ background: 'repeating-conic-gradient(#404040 0% 25%, #333 0% 50%) 50% / 20px 20px' }}>
          <Cropper
            image={image}
            crop={crop}
            zoom={zoom}
            aspect={currentAspect}
            onCropChange={onCropChange}
            onCropComplete={onCropCompleteCallback}
            onZoomChange={onZoomChange}
          />
        </div>

        <div className="p-6 bg-white">
          {/* Aspect Ratio Selector */}
          <div className="mb-4">
            <label className="block text-xs font-bold text-[#9E8070] uppercase mb-2">Bentuk Crop (Rasio)</label>
            <div className="flex gap-2">
              <button 
                onClick={() => setCurrentAspect(1)} 
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg border ${currentAspect === 1 ? 'bg-[#5C3D2E] text-white border-[#5C3D2E]' : 'bg-gray-50 text-[#9E8070] border-gray-200 hover:bg-gray-100'}`}
              >
                Kotak (1:1)
              </button>
              <button 
                onClick={() => setCurrentAspect(4/3)} 
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg border ${currentAspect === 4/3 ? 'bg-[#5C3D2E] text-white border-[#5C3D2E]' : 'bg-gray-50 text-[#9E8070] border-gray-200 hover:bg-gray-100'}`}
              >
                Normal (4:3)
              </button>
              <button 
                onClick={() => setCurrentAspect(16/9)} 
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg border ${currentAspect === 16/9 ? 'bg-[#5C3D2E] text-white border-[#5C3D2E]' : 'bg-gray-50 text-[#9E8070] border-gray-200 hover:bg-gray-100'}`}
              >
                Lanskap (16:9)
              </button>
              <button 
                onClick={() => setCurrentAspect(2.5)} 
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg border ${currentAspect === 2.5 ? 'bg-[#5C3D2E] text-white border-[#5C3D2E]' : 'bg-gray-50 text-[#9E8070] border-gray-200 hover:bg-gray-100'}`}
              >
                Lebar (2.5:1)
              </button>
              <button 
                onClick={() => setCurrentAspect(3.5)} 
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg border ${currentAspect === 3.5 ? 'bg-[#5C3D2E] text-white border-[#5C3D2E]' : 'bg-gray-50 text-[#9E8070] border-gray-200 hover:bg-gray-100'}`}
              >
                Sangat Lebar
              </button>
            </div>
          </div>

          <div className="mb-6">
            <label className="block text-xs font-bold text-[#9E8070] uppercase mb-3">Zoom</label>
            <input
              type="range"
              value={zoom}
              min={1}
              max={3}
              step={0.1}
              aria-labelledby="Zoom"
              onChange={(e) => onZoomChange(Number(e.target.value))}
              className="w-full h-1.5 bg-[#EDE5D8] rounded-lg appearance-none cursor-pointer accent-[#5C3D2E]"
            />
          </div>

          <div className="flex justify-end gap-3">
            <button
              onClick={onCancel}
              className="px-5 py-2 text-sm font-bold text-[#9E8070] hover:text-[#2C1F14]"
            >
              Batal
            </button>
            <button
              onClick={handleDone}
              className="px-6 py-2.5 bg-[#5C3D2E] text-white rounded-lg text-sm font-bold shadow-md hover:bg-[#432A1F] transition-all"
            >
              Selesai & Gunakan
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
