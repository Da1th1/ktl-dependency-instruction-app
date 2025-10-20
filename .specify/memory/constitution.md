<!--
SYNC IMPACT REPORT
===================
Version Change: [INITIAL] → 1.0.0
Modified Principles: None (initial creation)
Added Sections: All core principles
Removed Sections: None
Templates Status:
  ✅ plan-template.md - reviewed, constitution check section compatible
  ✅ spec-template.md - reviewed, requirements alignment confirmed
  ✅ tasks-template.md - reviewed, task categorization principles established
Follow-up TODOs: None - all placeholders filled
-->

# KTL Dependency Instruction App Constitution

## Core Principles

### I. Component-First Architecture

Every UI feature must be built as a reusable React component with clear props interface. Components must be:
- Self-contained with their own styles (Tailwind classes)
- Independently testable with TypeScript types
- Documented with clear usage examples
- Accessible (WCAG 2.1 AA compliant)

**Rationale**: Ensures maintainability, reusability, and consistent user experience across the form application. Component-first design enables rapid iteration and reduces technical debt.

### II. Form Data Integrity

All form data must be:
- Validated at both client and server levels
- Type-safe using TypeScript interfaces
- Persistable with clear state management (React Hook Form or similar)
- Exportable to structured formats (JSON, PDF)

**Rationale**: The application generates critical dependency instructions that must be accurate and reliable. Data integrity is non-negotiable for operational safety.

### III. Progressive Enhancement

The application must:
- Work without JavaScript for basic form submission (where feasible)
- Provide clear feedback for all user actions (loading states, error messages, success confirmations)
- Handle offline scenarios gracefully with local storage fallback
- Support keyboard navigation for all interactive elements

**Rationale**: Ensures accessibility and usability across different user capabilities, network conditions, and assistive technologies.

### IV. Mobile-First Responsive Design

All UI components must:
- Be designed for mobile screens first (320px+), then scale up
- Use relative units (rem, em, %) instead of fixed pixels
- Maintain touch-friendly targets (minimum 44×44px)
- Adapt layouts using Tailwind responsive utilities

**Rationale**: Field workers may access the form on tablets or mobile devices on-site. Mobile-first ensures optimal experience for the primary use case.

### V. Photo Upload Excellence

Image upload functionality must:
- Support up to 3 site photos with drag-and-drop interface
- Validate file types (JPEG, PNG) and sizes (max 5MB per image)
- Provide preview thumbnails with delete/replace options
- Optimize images client-side before upload to reduce bandwidth
- Handle upload failures with retry mechanisms

**Rationale**: Site photos are critical evidence for dependency instructions. The upload experience must be robust and user-friendly.

## Technical Standards

### Technology Stack

**Required Stack**:
- **Frontend Framework**: React 18+ with TypeScript
- **Styling**: Tailwind CSS 3+ (utility-first, no custom CSS unless justified)
- **Form Management**: React Hook Form for performance and validation
- **Build Tool**: Vite for fast development and optimized production builds
- **Deployment**: Static hosting (Vercel, Netlify) or containerized

**Rationale**: Modern, well-supported stack with excellent developer experience and production performance.

### Code Quality

All code must:
- Pass TypeScript strict mode compilation with zero errors
- Follow ESLint + Prettier configuration
- Maintain 100% type coverage (no `any` types without explicit justification)
- Use semantic HTML5 elements for accessibility
- Include JSDoc comments for complex functions

**Rationale**: High code quality standards prevent bugs and improve maintainability for long-term project health.

### Performance Targets

The application must meet:
- **Initial Load**: < 3 seconds on 3G network
- **Largest Contentful Paint (LCP)**: < 2.5 seconds
- **First Input Delay (FID)**: < 100ms
- **Cumulative Layout Shift (CLS)**: < 0.1
- **Lighthouse Score**: 90+ across all categories

**Rationale**: Fast, responsive applications improve user satisfaction and completion rates for form submissions.

## Development Workflow

### Implementation Process

1. **Design First**: Create responsive mockups or reference designs before coding
2. **Type Definitions**: Define TypeScript interfaces for all form data structures
3. **Component Structure**: Build from atomic components up to form sections
4. **Validation Rules**: Implement client-side validation with clear error messages
5. **Testing**: Manual testing across devices and browsers (Chrome, Safari, Firefox)
6. **Accessibility Audit**: Test with keyboard navigation and screen readers

### Review Gates

Before merging any feature:
- [ ] TypeScript compilation succeeds with zero errors
- [ ] ESLint shows no warnings or errors
- [ ] Form validation works for all required fields
- [ ] Mobile responsive design verified on real device or emulator
- [ ] Accessibility checks pass (keyboard nav, screen reader, contrast)
- [ ] Photo upload tested with various file sizes and types
- [ ] "Generate Instruction" button produces expected output

## Governance

### Constitution Authority

This constitution supersedes all other development practices and decisions for the KTL Dependency Instruction App. Any deviation from these principles must be:
1. Documented with clear justification
2. Reviewed for impact on user experience and data integrity
3. Approved before implementation
4. Added to the Complexity Tracking section of affected plans

### Amendment Process

Constitution amendments require:
1. Written proposal documenting the change and rationale
2. Impact analysis on existing components and features
3. Version bump following semantic versioning:
   - **MAJOR**: Breaking changes to core principles or architecture
   - **MINOR**: New principles added or significant expansions
   - **PATCH**: Clarifications, typos, non-semantic updates
4. Update to all affected template files and documentation

### Compliance Review

All implementation plans (plan.md) must include a "Constitution Check" section verifying:
- Component architecture follows principle I
- Form data handling follows principle II
- Accessibility requirements meet principle III
- Responsive design follows principle IV
- Photo upload meets principle V (if applicable)

Any violations must be justified in the Complexity Tracking table.

**Version**: 1.0.0 | **Ratified**: 2025-10-19 | **Last Amended**: 2025-10-19
