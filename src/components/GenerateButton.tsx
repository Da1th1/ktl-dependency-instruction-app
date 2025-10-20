import { FileDown, Loader2 } from 'lucide-react'

interface GenerateButtonProps {
  isLoading: boolean
}

/**
 * Submit button to generate the dependency instruction
 * Shows loading state during generation
 */
export function GenerateButton({ isLoading }: GenerateButtonProps) {
  return (
    <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6">
      <div className="flex flex-col sm:flex-row items-center gap-4">
        <div className="flex-1 text-center sm:text-left">
          <h3 className="text-lg font-semibold text-gray-900">Ready to Generate?</h3>
          <p className="text-sm text-gray-600 mt-1">
            Review your information and click the button to generate the dependency instruction
          </p>
        </div>
        <button
          type="submit"
          disabled={isLoading}
          className={`
            px-8 py-3 rounded-lg font-semibold text-white
            flex items-center gap-3 min-w-[200px] justify-center
            transition-all duration-200 transform
            focus:outline-none focus:ring-4 focus:ring-primary-300
            ${
              isLoading
                ? 'bg-gray-400 cursor-not-allowed'
                : 'bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 hover:shadow-lg hover:scale-[1.02] active:scale-[0.98]'
            }
          `}
        >
          {isLoading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>Generating...</span>
            </>
          ) : (
            <>
              <FileDown className="w-5 h-5" />
              <span>Generate Instruction</span>
            </>
          )}
        </button>
      </div>
    </div>
  )
}

