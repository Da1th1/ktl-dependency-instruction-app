import { useState } from 'react'
import { useForm, FormProvider } from 'react-hook-form'
import { FileText } from 'lucide-react'
import { FormData, emptyFormData } from './types/form'
import { FormHeader } from './components/FormHeader'
import { ProjectInfoSectionUpdated } from './components/ProjectInfoSectionUpdated'
import { DependencyTypeSelector } from './components/DependencyTypeSelector'
import { BaseFieldsSection } from './components/BaseFieldsSection'
import { DynamicDependencyFields } from './components/DynamicDependencyFields'
import { PhotoUploadSection } from './components/PhotoUploadSection'
import { GenerateButton } from './components/GenerateButton'

function App() {
  const [isGenerating, setIsGenerating] = useState(false)
  
  const methods = useForm<FormData>({
    defaultValues: emptyFormData,
    mode: 'onBlur',
  })

  const onSubmit = async (data: FormData) => {
    setIsGenerating(true)
    
    try {
      console.log('Generating instruction with data:', data)
      
      // Call backend API to generate PDF
      const API_URL = (import.meta as any).env?.VITE_API_URL || 'http://localhost:3000'
      const response = await fetch(`${API_URL}/api/instructions/generate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      })

      const result = await response.json()

      if (!response.ok || !result.success) {
        throw new Error(result.error?.message || 'Failed to generate PDF')
      }

      console.log('PDF generated successfully:', result.pdfUrl)

      // Download the PDF
      const pdfResponse = await fetch(result.pdfUrl)
      const pdfBlob = await pdfResponse.blob()
      const pdfUrl = window.URL.createObjectURL(pdfBlob)
      
      const link = document.createElement('a')
      link.href = pdfUrl
      link.download = result.filename || 'instruction.pdf'
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      window.URL.revokeObjectURL(pdfUrl)

      alert('✓ Instruction PDF generated and downloaded successfully!')
    } catch (error: any) {
      console.error('Error generating instruction:', error)
      alert(`Failed to generate instruction: ${error.message}`)
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <FormProvider {...methods}>
        <form
          onSubmit={methods.handleSubmit(onSubmit)}
          className="max-w-5xl mx-auto p-4 sm:p-6 lg:p-8 space-y-6"
        >
          {/* Header */}
          <FormHeader
            icon={<FileText className="w-8 h-8 text-primary-600" />}
            title="KTL Dependency Instruction Form"
            subtitle="Complete all required fields to generate a dependency instruction"
          />

          {/* Form Sections */}
          <div className="space-y-6">
            <ProjectInfoSectionUpdated />
            <DependencyTypeSelector />
            <BaseFieldsSection />
            <DynamicDependencyFields />
            <PhotoUploadSection maxPhotos={3} />
          </div>

          {/* Submit Button */}
          <GenerateButton isLoading={isGenerating} />
        </form>
      </FormProvider>
    </div>
  )
}

export default App

