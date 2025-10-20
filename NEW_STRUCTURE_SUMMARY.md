# ✅ New Form Structure Implemented

## Form Flow

1. **Project ID Lookup** (optional) - Auto-populate project info
2. **Project Information** (7 required fields)
3. **Instruction Type Selector** (dropdown - required)
4. **Dynamic Instruction Section** (changes based on type selected)
5. **Site Photos** (up to 3, optional)
6. **Additional Notes** (optional)

## New Project Info Fields

| Field | Type | Required | Example |
|-------|------|----------|---------|
| KTL Project Name | Text | ✅ | "M25 Junction Upgrade" |
| Sharepoint Folder | Text | ✅ | "/sites/ktl/projects/M25" |
| Site Type | Text | ✅ | "Highway" |
| Site Address | Text | ✅ | "M25 Junction 15, Surrey" |
| Site Post Code | Text | ✅ | "GU24 8HQ" |
| Eastings | Text | ✅ | "501234" |
| Northings | Text | ✅ | "156789" |

## Instruction Types

The dropdown offers 6 instruction types, each with different fields:

### 1. Dependency Instruction
- Dependency Type
- Priority (High/Medium/Low)
- Description
- Required By
- Estimated Duration
- Dependencies

### 2. Technical Instruction
- Equipment Required
- Materials Required
- Special Requirements
- Quality Standards

### 3. Safety Instruction
- Hazard Type
- Risk Level (Critical/High/Medium/Low)
- Control Measures
- PPE Required
- Emergency Procedures

### 4. Quality Instruction
- Quality Standard
- Inspection Requirements
- Test Methods
- Acceptance Criteria
- Documentation Required

### 5. Environmental Instruction
- Environmental Aspect
- Control Measures
- Compliance Requirements
- Monitoring & Reporting

### 6. Access Instruction
- Access Type
- Access Route
- Restrictions & Requirements
- Contact for Access
- Access Hours
- Logistics & Parking

## Files Updated

✅ `FORM_STRUCTURE.md` - Updated documentation
✅ `src/types/form.ts` - New type definitions
✅ `src/components/InstructionTypeSelector.tsx` - NEW dropdown component
✅ `src/components/DynamicInstructionSection.tsx` - NEW dynamic section

## Next Steps

1. Update `ProjectInfoSectionV2.tsx` with new fields
2. Update `App.tsx` to include new components
3. Remove old sections (DependencyDetailsSection, TechnicalInfoSection, ScheduleInfoSection)
4. Update the validation schema
5. Update PDF generation to handle dynamic instruction types

## How It Works

```
User Flow:
1. (Optional) Enter Project ID → Auto-fills 7 project fields
2. Fill/verify Project Info (7 fields)
3. Select Instruction Type from dropdown
4. → Dynamic section appears with relevant fields
5. Upload photos (optional)
6. Add notes (optional)
7. Generate PDF
```

The form is now much more flexible and tailored to specific instruction types!

