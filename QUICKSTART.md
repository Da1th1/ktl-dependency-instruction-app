# Quick Start Guide

## Get Started in 3 Minutes

### 1. Install Dependencies

\`\`\`bash
npm install
\`\`\`

### 2. Start Development Server

\`\`\`bash
npm run dev
\`\`\`

### 3. Open Browser

Navigate to: **http://localhost:3000**

---

## 🎯 What You'll See

A PowerApps-style form with these sections:

1. **Project Information** (Required)
   - Project name, number, location
   - Contractor and contact details

2. **Dependency Details** (Required)
   - Type, priority, description
   - Required by, duration

3. **Technical Information**
   - Equipment and materials
   - Safety considerations (Required)
   - Quality standards (Required)

4. **Schedule Information** (Required)
   - Start/end dates
   - Critical path indicator
   - Milestones

5. **Site Photos** (Optional)
   - Upload up to 3 photos
   - Drag-and-drop supported
   - JPEG/PNG, max 5MB each

6. **Additional Notes** (Optional)
   - Supplementary information

---

## 📸 Testing Photo Upload

1. Click the upload area or drag files
2. Only JPEG/PNG accepted, max 5MB
3. Up to 3 photos total
4. Hover over photos to see delete button
5. Photos show preview with filename

---

## 🧪 Testing Form Validation

Try these to see validation in action:

- Leave required fields empty and click "Generate Instruction"
- Enter invalid email format (e.g., "notanemail")
- Enter invalid phone number
- Try uploading a file larger than 5MB
- Try uploading a non-image file (like .txt or .pdf)
- Set end date before start date
- Enter description less than 20 characters

---

## 📋 Excel File Integration

**You mentioned an Excel file** - To map it to this form:

1. **Share the Excel file** with field names and structure
2. I'll update `src/types/form.ts` to match your columns
3. Adjust section components to match your exact fields
4. Configure validation rules based on your requirements

### Current Form Structure

The form currently has these field categories:

- **Project Info**: 7 fields (name, number, location, contractor, contact details)
- **Dependency Details**: 6 fields (type, priority, description, required by, duration, dependencies)
- **Technical Info**: 5 fields (equipment, materials, special requirements, safety, quality)
- **Schedule Info**: 5 fields (start/end dates, critical path flag, buffer days, milestones)
- **Photos**: Up to 3 images
- **Notes**: 1 text area (max 2000 chars)

### Example: Mapping Your Excel

If your Excel has columns like:

| Excel Column | Maps To |
|--------------|---------|
| Project_Name | projectInfo.projectName |
| Site_Location | projectInfo.location |
| Priority_Level | dependencyDetails.priority |
| Start_Date | scheduleInfo.startDate |

I can adjust the form structure to match exactly.

---

## 🎨 Customizing the Form

### Change Maximum Photos

Edit `src/App.tsx`:

\`\`\`tsx
<PhotoUploadSection maxPhotos={5} /> {/* Change 3 to 5 */}
\`\`\`

### Change Colors

Edit `tailwind.config.js`:

\`\`\`javascript
colors: {
  primary: {
    // Change these to your brand colors
    600: '#0284c7',  // Main color
    700: '#0369a1',  // Darker shade
  }
}
\`\`\`

### Add a New Field

1. Add to type in `src/types/form.ts`
2. Add to empty form data
3. Add input to relevant section component

Example:

\`\`\`tsx
<FormInput
  label="Budget Estimate"
  {...register('projectInfo.budgetEstimate')}
  placeholder="e.g., $50,000"
/>
\`\`\`

---

## 🚀 Next Steps

### Backend Integration

Update `src/App.tsx` in the `onSubmit` function:

\`\`\`typescript
const onSubmit = async (data: FormData) => {
  try {
    const response = await fetch('/api/instructions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
    
    const result = await response.json()
    console.log('Instruction created:', result)
  } catch (error) {
    console.error('Error:', error)
  }
}
\`\`\`

### Generate PDF

Install a PDF library:

\`\`\`bash
npm install jspdf
\`\`\`

Then use it in `onSubmit`:

\`\`\`typescript
import { jsPDF } from 'jspdf'

const generatePDF = (data: FormData) => {
  const doc = new jsPDF()
  doc.text('Dependency Instruction', 20, 20)
  doc.text(\`Project: \${data.projectInfo.projectName}\`, 20, 30)
  // Add more content...
  doc.save('dependency-instruction.pdf')
}
\`\`\`

---

## ❓ Troubleshooting

### Port 3000 Already in Use

Change port in `vite.config.ts`:

\`\`\`typescript
server: {
  port: 3001, // Change to any available port
}
\`\`\`

### TypeScript Errors

Rebuild:

\`\`\`bash
rm -rf node_modules
npm install
npm run dev
\`\`\`

### Photos Not Uploading

Check browser console for errors. Ensure:
- File is JPEG or PNG
- File size < 5MB
- Less than 3 photos total

---

## 📞 Need Help?

1. Check main `README.md` for detailed documentation
2. Review `.specify/memory/constitution.md` for project principles
3. Inspect component files for inline documentation
4. Check browser console for runtime errors

---

**Ready to customize?** Share your Excel file and I'll map the fields exactly! 🎯

