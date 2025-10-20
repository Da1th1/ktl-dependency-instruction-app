import { useState, useRef, ChangeEvent, DragEvent } from 'react'
import { useFormContext } from 'react-hook-form'
import { Upload, X, Image as ImageIcon, AlertCircle } from 'lucide-react'
import { FormSection } from './FormSection'
import { FormData, SitePhoto } from '../types/form'

interface PhotoUploadSectionProps {
  maxPhotos?: number
}

/**
 * Photo upload section with drag-and-drop support
 * Handles up to maxPhotos images with preview and validation
 */
export function PhotoUploadSection({ maxPhotos = 3 }: PhotoUploadSectionProps) {
  const { setValue, watch } = useFormContext<FormData>()
  const photos = watch('sitePhotos') || []
  
  const [isDragging, setIsDragging] = useState(false)
  const [uploadError, setUploadError] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const MAX_SIZE = 5 * 1024 * 1024 // 5MB
  const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/jpg']

  const validateFile = (file: File): string | null => {
    if (!ALLOWED_TYPES.includes(file.type)) {
      return 'Only JPEG and PNG images are allowed'
    }
    if (file.size > MAX_SIZE) {
      return 'Image size must be less than 5MB'
    }
    return null
  }

  const addPhotos = (files: FileList | null) => {
    if (!files) return

    setUploadError(null)
    const newPhotos: SitePhoto[] = []

    Array.from(files).forEach((file) => {
      const error = validateFile(file)
      if (error) {
        setUploadError(error)
        return
      }

      if (photos.length + newPhotos.length >= maxPhotos) {
        setUploadError(`Maximum ${maxPhotos} photos allowed`)
        return
      }

      const photo: SitePhoto = {
        id: `${Date.now()}-${Math.random()}`,
        file,
        preview: URL.createObjectURL(file),
        uploadedAt: new Date(),
      }
      newPhotos.push(photo)
    })

    if (newPhotos.length > 0) {
      setValue('sitePhotos', [...photos, ...newPhotos], { shouldValidate: true })
    }
  }

  const removePhoto = (id: string) => {
    const photo = photos.find((p) => p.id === id)
    if (photo) {
      URL.revokeObjectURL(photo.preview)
    }
    setValue(
      'sitePhotos',
      photos.filter((p) => p.id !== id),
      { shouldValidate: true }
    )
    setUploadError(null)
  }

  const handleFileInput = (e: ChangeEvent<HTMLInputElement>) => {
    addPhotos(e.target.files)
  }

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragging(false)
  }

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragging(false)
    addPhotos(e.dataTransfer.files)
  }

  const handleClick = () => {
    fileInputRef.current?.click()
  }

  return (
    <FormSection
      title="Site Photos"
      description={`Upload up to ${maxPhotos} site photos (JPEG/PNG, max 5MB each)`}
      icon={<ImageIcon className="w-6 h-6" />}
    >
      {/* Photo Grid */}
      {photos.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-4">
          {photos.map((photo) => (
            <div
              key={photo.id}
              className="relative group aspect-video bg-gray-100 rounded-lg overflow-hidden border-2 border-gray-200"
            >
              <img
                src={photo.preview}
                alt="Site photo"
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => removePhoto(photo.id)}
                className="absolute top-2 right-2 p-1.5 bg-red-500 text-white rounded-full 
                           opacity-0 group-hover:opacity-100 transition-opacity duration-200
                           hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-500"
                aria-label="Remove photo"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="absolute bottom-0 left-0 right-0 bg-black/50 text-white text-xs p-2">
                {photo.file.name}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Upload Area */}
      {photos.length < maxPhotos && (
        <>
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={handleClick}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                handleClick()
              }
            }}
            className={`
              border-2 border-dashed rounded-lg p-8
              transition-all duration-200 cursor-pointer
              flex flex-col items-center justify-center gap-3
              hover:border-primary-500 hover:bg-primary-50
              focus:outline-none focus:ring-2 focus:ring-primary-500
              ${isDragging ? 'border-primary-500 bg-primary-50 scale-[1.02]' : 'border-gray-300'}
            `}
          >
            <Upload className={`w-12 h-12 ${isDragging ? 'text-primary-500' : 'text-gray-400'}`} />
            <div className="text-center">
              <p className="text-sm font-medium text-gray-900">
                Click to upload or drag and drop
              </p>
              <p className="text-xs text-gray-500 mt-1">
                JPEG or PNG, max 5MB ({maxPhotos - photos.length} remaining)
              </p>
            </div>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/jpg"
            multiple
            onChange={handleFileInput}
            className="hidden"
            aria-label="Upload site photos"
          />
        </>
      )}

      {/* Error Message */}
      {uploadError && (
        <div
          className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-start gap-2"
          role="alert"
        >
          <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-red-700">{uploadError}</p>
        </div>
      )}

      {/* Info */}
      <p className="text-sm text-gray-500 mt-4">
        {photos.length === 0
          ? 'No photos uploaded yet. Site photos help document conditions and requirements.'
          : `${photos.length} of ${maxPhotos} photos uploaded.`}
      </p>
    </FormSection>
  )
}

