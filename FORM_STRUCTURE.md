# Form Structure Overview

This document outlines the complete structure of the KTL Dependency Instruction Form.

## 📊 Form Data Model

\`\`\`typescript
FormData {
  projectId?: string              // Optional - from Project ID lookup
  
  projectInfo: {
    ktlProjectName: string        // Required
    sharepointFolder: string      // Required
    siteType: string              // Required
    siteAddress: string           // Required
    sitePostCode: string          // Required
    eastings: string              // Required (coordinate)
    northings: string             // Required (coordinate)
  }
  
  instructionType: string         // Required - dropdown selection
  // Options: 'dependency', 'technical', 'safety', 'quality', 'environmental', 'access'
  
  instructionDetails: {           // Dynamic based on instructionType
    // Fields change based on selected instruction type
    [key: string]: any
  }
  
  sitePhotos: Array<{             // Optional (max 3)
    id: string
    file: File                    // JPEG/PNG, max 5MB
    preview: string               // Data URL
    uploadedAt: Date
  }>
  
  additionalNotes: string         // Optional (max 2000 chars)
}
\`\`\`

---

## 🎨 Visual Layout

\`\`\`
┌─────────────────────────────────────────────────────┐
│  📄 KTL Dependency Instruction Form                 │
│  Complete all required fields to generate...        │
└─────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────┐
│ 🏢 PROJECT INFORMATION                    [Required] │
├─────────────────────────────────────────────────────┤
│ Project Name*        │ Project Number*              │
│ Location*                                            │
│ Contractor Name*     │ Contact Person*              │
│ Contact Phone*       │ Contact Email*               │
└─────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────┐
│ 🔀 DEPENDENCY DETAILS                     [Required] │
├─────────────────────────────────────────────────────┤
│ Dependency Type*     │ Priority*                    │
│ Description* (min 20 characters)                     │
│ Required By*         │ Estimated Duration*          │
│ Dependencies (optional)                              │
└─────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────┐
│ 🔧 TECHNICAL INFORMATION                             │
├─────────────────────────────────────────────────────┤
│ Equipment Required                                   │
│ Materials Required                                   │
│ Special Requirements                                 │
│ Safety Considerations* (min 10 characters)          │
│ Quality Standards*                                   │
└─────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────┐
│ 📅 SCHEDULE INFORMATION                   [Required] │
├─────────────────────────────────────────────────────┤
│ Start Date*          │ End Date*                    │
│ ☐ This is a Critical Path Item                      │
│ Buffer Days          │                               │
│ Milestones                                           │
└─────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────┐
│ 📷 SITE PHOTOS                                       │
├─────────────────────────────────────────────────────┤
│ ┌─────────┐  ┌─────────┐  ┌─────────┐             │
│ │ Photo 1 │  │ Photo 2 │  │ Photo 3 │             │
│ │  [X]    │  │  [X]    │  │  [X]    │             │
│ └─────────┘  └─────────┘  └─────────┘             │
│                                                      │
│ ┌──────────────────────────────────────────┐       │
│ │  📤 Click to upload or drag and drop     │       │
│ │  JPEG or PNG, max 5MB                    │       │
│ └──────────────────────────────────────────┘       │
└─────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────┐
│ 📝 ADDITIONAL NOTES                                  │
├─────────────────────────────────────────────────────┤
│ Notes (0 / 2000)                                     │
│                                                      │
│                                                      │
└─────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────┐
│ Ready to Generate?                                   │
│ Review your information and click the button...     │
│                                   [Generate Inst...] │
└─────────────────────────────────────────────────────┘
\`\`\`

---

## 🔍 Field-by-Field Breakdown

### Section 1: Project Information

| Field | Type | Required | Validation | Example |
|-------|------|----------|------------|---------|
| Project Name | Text | ✅ | Not empty | "Highway 101 Bridge" |
| Project Number | Text | ✅ | Not empty | "KTL-2025-001" |
| Location | Text | ✅ | Not empty | "San Francisco, CA" |
| Contractor Name | Text | ✅ | Not empty | "ABC Construction" |
| Contact Person | Text | ✅ | Not empty | "John Smith" |
| Contact Phone | Tel | ✅ | Phone format | "(555) 123-4567" |
| Contact Email | Email | ✅ | Email format | "john@abc.com" |

### Section 2: Dependency Details

| Field | Type | Required | Validation | Example |
|-------|------|----------|------------|---------|
| Dependency Type | Text | ✅ | Not empty | "Equipment Install" |
| Description | Textarea | ✅ | Min 20 chars | "Installation of..." |
| Required By | Text | ✅ | Not empty | "Structural Team" |
| Priority | Select | ✅ | High/Med/Low | "High" |
| Estimated Duration | Text | ✅ | Not empty | "2 weeks" |
| Dependencies | Textarea | ❌ | None | "Permit approval" |

### Section 3: Technical Information

| Field | Type | Required | Validation | Example |
|-------|------|----------|------------|---------|
| Equipment Required | Textarea | ❌ | None | "Crane, excavator" |
| Materials Required | Textarea | ❌ | None | "Steel beams, bolts" |
| Special Requirements | Textarea | ❌ | None | "OSHA certification" |
| Safety Considerations | Textarea | ✅ | Min 10 chars | "Hard hats required" |
| Quality Standards | Textarea | ✅ | Not empty | "ISO 9001 compliant" |

### Section 4: Schedule Information

| Field | Type | Required | Validation | Example |
|-------|------|----------|------------|---------|
| Start Date | Date | ✅ | Valid date | "2025-11-01" |
| End Date | Date | ✅ | >= Start Date | "2025-11-15" |
| Critical Path | Checkbox | ❌ | Boolean | true/false |
| Buffer Days | Number | ❌ | Positive int | "3" |
| Milestones | Textarea | ❌ | None | "Foundation: Nov 5" |

### Section 5: Site Photos

| Field | Type | Required | Validation | Example |
|-------|------|----------|------------|---------|
| Photos | File[] | ❌ | Max 3, JPEG/PNG, <5MB | image.jpg |

### Section 6: Additional Notes

| Field | Type | Required | Validation | Example |
|-------|------|----------|------------|---------|
| Additional Notes | Textarea | ❌ | Max 2000 chars | "Weather dependent" |

---

## 🎯 Required vs Optional Summary

### Always Required (13 fields)
1. Project Name
2. Project Number
3. Location
4. Contractor Name
5. Contact Person
6. Contact Phone
7. Contact Email
8. Dependency Type
9. Description (min 20 chars)
10. Required By
11. Priority
12. Estimated Duration
13. Safety Considerations (min 10 chars)
14. Quality Standards
15. Start Date
16. End Date

### Optional (12 fields)
1. Dependencies
2. Equipment Required
3. Materials Required
4. Special Requirements
5. Critical Path Flag
6. Buffer Days
7. Milestones
8. Site Photos (up to 3)
9. Additional Notes

**Total Fields**: 25 input fields + 3 photo slots

---

## 📤 Form Submission

When "Generate Instruction" is clicked:

1. **Validation**: All required fields checked
2. **Error Display**: Scroll to first error, show inline messages
3. **Loading State**: Button shows "Generating..." with spinner
4. **Data Processing**: Form data + photos sent to handler
5. **Success**: Instruction generated/downloaded
6. **Error Handling**: User-friendly error messages

---

## 🔄 State Management

The form uses **React Hook Form** for:

- Form state management
- Field validation
- Error handling
- Dirty/touched states
- Performance optimization (minimal re-renders)

Photos are managed separately with custom state for:

- Preview generation
- File size validation
- Drag-and-drop handling
- Upload progress (future)

---

## 🎨 Responsive Breakpoints

| Breakpoint | Width | Layout Changes |
|------------|-------|----------------|
| Mobile | < 640px | Single column, stacked inputs |
| Tablet | 640px - 1024px | 2-column grid for paired inputs |
| Desktop | > 1024px | Full 2-column layout, max-width container |

All form elements have:
- Minimum 44×44px touch targets
- Adequate spacing for mobile
- Readable font sizes (16px minimum)
- No horizontal scrolling

---

## ♿ Accessibility Features

✅ Semantic HTML (form, fieldset, label)  
✅ ARIA labels and descriptions  
✅ Keyboard navigation (Tab, Enter, Space)  
✅ Error announcements (role="alert")  
✅ Focus indicators  
✅ Screen reader compatible  
✅ Color contrast WCAG AA  
✅ Required field indicators  

---

## 🔐 Validation Rules Summary

| Validation Type | Implementation |
|----------------|----------------|
| Required fields | React Hook Form `required` rule |
| Email format | Regex pattern validation |
| Phone format | Regex pattern validation |
| Min/max length | `minLength`/`maxLength` rules |
| Date comparison | Custom `validate` function |
| File type | Client-side MIME type check |
| File size | Client-side size check |
| Character count | `maxLength` with visual counter |

---

## 📱 Mobile Considerations

- **Touch-friendly**: All buttons/inputs 44×44px minimum
- **Pinch-zoom**: Enabled, no viewport restrictions
- **Input types**: Proper keyboard types (tel, email, date, number)
- **Drag-drop**: Works on mobile with proper event handling
- **Photo upload**: Native camera access on mobile devices
- **Orientation**: Supports both portrait and landscape

---

## 🚀 Performance Optimizations

- **Code splitting**: Lazy-loaded components (if needed)
- **Image optimization**: Client-side resize before upload
- **Debounced validation**: Reduces validation calls
- **Memo-ized components**: Prevents unnecessary re-renders
- **Vite build**: Optimized production bundle
- **Tailwind purge**: Removes unused CSS classes

---

This structure can be customized based on your Excel file. Share your Excel template and I'll adjust the fields to match exactly! 🎯

