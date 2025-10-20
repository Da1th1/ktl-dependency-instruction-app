# Feature Specification: Site Instruction Form with Site-ID Lookup & Email Workflow

**Feature Branch**: `001-site-instruction-form`  
**Created**: October 19, 2025  
**Status**: Draft  
**Input**: User description: "Allow users to select a Site ID, auto-populate site details from the tracker CSV, complete the form, generate a PDF, and email it to a supplier."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Site Instruction Creation with Auto-Populate (Priority: P1)

A project coordinator needs to create a site instruction document for a construction site. They enter the Site ID, and the system automatically fills in all known site details from the master tracker, saving time and reducing errors. They complete the remaining fields, upload site photos, and generate a professional PDF that matches the company's Excel template branding.

**Why this priority**: This is the core value proposition - digitizing the manual Excel process while maintaining brand consistency. Without this, the feature provides no value.

**Independent Test**: Can be fully tested by entering a valid Site ID, completing the form fields, and verifying that a correctly formatted PDF is generated with all data and images. Delivers standalone value as a digital form replacement for the Excel template.

**Acceptance Scenarios**:

1. **Given** a valid Site ID exists in the tracker CSV, **When** the user enters it in the Site ID field, **Then** the system auto-fills site name, address, project manager, and other related fields
2. **Given** an invalid Site ID is entered, **When** the user submits, **Then** an alert displays "Site not found. Please verify Site ID." and allows manual entry
3. **Given** all mandatory fields are completed and valid, **When** the user uploads up to 3 site images, **Then** the images are accepted and preview thumbnails are shown
4. **Given** the form is incomplete with missing mandatory fields, **When** the user attempts to generate the PDF, **Then** the Generate button remains disabled and visual indicators (⚠️) highlight missing fields
5. **Given** all mandatory fields are completed, **When** the user clicks "Generate Instruction", **Then** a PDF is created within 5 seconds using the Excel template layout, includes all form data and site images, and is named with pattern [SiteID]_[YYYY-MM-DD]_[Instruction].pdf

---

### User Story 2 - Email Delivery to Suppliers (Priority: P2)

After generating the site instruction PDF, the user needs to send it to one or more suppliers. They enter supplier email addresses, click send, and the system delivers the PDF as an attachment with a professional message. The user receives confirmation when sent successfully or an error message if delivery fails.

**Why this priority**: This automates the distribution process, eliminating the manual step of downloading the PDF and composing an email. It's the second most important feature as it completes the digital workflow.

**Independent Test**: Can be tested independently by using a pre-generated PDF, entering recipient emails, and verifying successful delivery with correct subject line, body content, and attachment. Delivers value by automating manual email distribution.

**Acceptance Scenarios**:

1. **Given** a PDF has been generated, **When** the user enters one or more valid supplier email addresses and clicks "Send Instruction", **Then** the system sends the PDF with subject "Site Instruction for [SiteID]" and body "Please find attached the instruction sheet for [SiteID]. Regards, [UserName] – [Company]"
2. **Given** the email is sent successfully, **When** the operation completes, **Then** a confirmation toast appears saying "Instruction sent successfully to [email addresses]"
3. **Given** the email sending fails, **When** the system attempts delivery up to 3 times, **Then** an error message displays explaining the failure and suggesting retry
4. **Given** multiple email addresses are provided, **When** the user sends the instruction, **Then** all recipients receive the same PDF attachment

---

### User Story 3 - Instruction History Management (Priority: P3)

An administrator needs to view, track, and manage all previously sent site instructions. They access an admin dashboard that lists all instructions with key details (Site ID, date sent, recipients), and can download, re-send, or delete records as needed.

**Why this priority**: This provides audit capability and record management, important for compliance and operational tracking but not essential for the primary workflow.

**Independent Test**: Can be tested independently by creating several test instructions, verifying they appear in the admin list with correct metadata, and testing download/re-send/delete operations. Delivers value as a standalone audit and management tool.

**Acceptance Scenarios**:

1. **Given** multiple instructions have been sent, **When** an admin accesses the admin interface, **Then** a list displays with columns: Site ID, Date Sent, Recipient Emails, and Download link
2. **Given** an instruction record is selected, **When** the admin clicks the Download link, **Then** the original PDF is retrieved and downloaded
3. **Given** an instruction needs to be resent, **When** the admin clicks Re-send, **Then** the system prompts for new recipient emails and sends the existing PDF
4. **Given** an instruction record needs removal, **When** the admin clicks Delete, **Then** the system confirms the action and removes the record from the list

---

### User Story 4 - Tracker Data Refresh (Priority: P3)

When the master tracker CSV is updated with new sites or changed information, an administrator needs to refresh the system's lookup data without restarting the application. They click a "Reload Data" button and the system updates its internal cache with the latest tracker information.

**Why this priority**: This provides operational flexibility for data management but is not critical to the core workflow. Initial data loading at startup may be sufficient for MVP.

**Independent Test**: Can be tested independently by modifying the tracker CSV, clicking "Reload Data", and verifying that newly added Site IDs can now be looked up. Delivers value as a standalone data management feature.

**Acceptance Scenarios**:

1. **Given** the tracker CSV has been updated with new sites, **When** the admin clicks "Reload Data", **Then** the system refreshes its internal lookup data
2. **Given** the reload is successful, **When** the operation completes, **Then** a success message displays "Tracker updated successfully"
3. **Given** a newly added Site ID exists after reload, **When** a user enters it in the form, **Then** the auto-populate works with the new data

---

### Edge Cases

- What happens when the CSV file is missing or corrupted at startup or reload?
- How does the system handle very large site images (e.g., 20MB+ files)?
- What if a user uploads non-image files (e.g., PDFs, documents) in the image upload section?
- What happens when the form is partially completed and the user navigates away without saving?
- How does the system handle special characters or very long text in form fields that might break PDF layout?
- What if the email sending fails after 3 retries - is the PDF still saved locally?
- What happens when an admin tries to re-send an instruction but the original PDF file is missing?
- How does the system handle duplicate Site IDs in the CSV tracker?
- What if two users generate instructions for the same Site ID simultaneously?

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST perform a lookup in the master tracker CSV when a Site ID is entered and auto-fill all available fields including site name, address, project manager, and other site details
- **FR-002**: System MUST display an alert "Site not found. Please verify Site ID." when no matching Site ID exists in the tracker, and allow the user to proceed with manual entry
- **FR-003**: System MUST replicate the Excel template's layout exactly, including all sections, field labels, grouping headers, input types (text, number, date, dropdown), and visual structure
- **FR-004**: System MUST provide upload controls that accept up to 3 site images in common formats (JPEG, PNG)
- **FR-005**: System MUST validate all mandatory fields (those highlighted in yellow in the Excel template) before allowing form submission
- **FR-006**: System MUST display visual indicators (✓ for complete, ⚠️ for incomplete) showing the completion status of mandatory fields in real-time
- **FR-007**: System MUST keep the "Generate Instruction" and "Send Instruction" buttons disabled until all mandatory fields are valid
- **FR-008**: System MUST generate a PDF document that replicates the Excel template branding and layout when the user clicks "Generate Instruction" or "Send Instruction"
- **FR-009**: System MUST include all form data and uploaded site images in the generated PDF document
- **FR-010**: System MUST name the PDF file using the pattern [SiteID]_[YYYY-MM-DD]_[Instruction].pdf
- **FR-011**: System MUST allow users to enter one or more supplier email addresses after PDF generation
- **FR-012**: System MUST send the PDF as an email attachment with subject line "Site Instruction for [SiteID]" and body text "Please find attached the instruction sheet for [SiteID]. Regards, [UserName] – [Company]"
- **FR-013**: System MUST display a confirmation toast message upon successful email delivery
- **FR-014**: System MUST display an error message when email sending fails, after attempting up to 3 retries
- **FR-015**: System MUST provide an admin interface that lists all previously generated instructions with columns: Site ID, Date Sent, Recipient Emails, and Download link
- **FR-016**: Admin interface MUST allow administrators to download the original PDF for any instruction record
- **FR-017**: Admin interface MUST allow administrators to re-send an instruction to new recipients
- **FR-018**: Admin interface MUST allow administrators to delete instruction records
- **FR-019**: System MUST provide a "Reload Data" button that refreshes the internal tracker CSV lookup data
- **FR-020**: System MUST display "Tracker updated successfully" message upon successful data reload

### Key Entities

- **Site**: Represents a physical construction or project site with attributes including Site ID (unique identifier), site name, address, project manager name, and other site-specific details stored in the master tracker CSV
- **Instruction Form**: Represents a completed site instruction with all user-entered data including mandatory and optional fields, uploaded images, creation timestamp, and completion status
- **PDF Document**: Represents the generated instruction document that follows the Excel template branding, contains all form data and images, and is identified by a filename pattern
- **Email Notification**: Represents an outbound email delivery containing the PDF attachment, recipient email addresses, subject line, body text, send timestamp, and delivery status
- **Instruction History Record**: Represents a historical entry of a sent instruction including Site ID, send date, recipient email addresses, reference to the original PDF, and metadata for admin tracking

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Users can complete the entire form (from Site ID entry to PDF generation) in under 5 minutes for a typical site instruction
- **SC-002**: The PDF document is generated in under 5 seconds from the moment the user clicks "Generate Instruction"
- **SC-003**: 95% of users successfully complete their first site instruction without requiring support assistance
- **SC-004**: Email delivery succeeds on first attempt for 90% of submissions, with remaining 10% succeeding within 3 retry attempts
- **SC-005**: Site ID auto-populate reduces data entry time by at least 70% compared to manual Excel form completion
- **SC-006**: The system supports at least 50 concurrent users completing forms without performance degradation
- **SC-007**: The admin interface can display and filter instruction history containing up to 10,000 records without lag
- **SC-008**: Form validation errors are immediately visible to users, resulting in 95% of mandatory fields being correctly completed before submission attempt
- **SC-009**: The generated PDF layout matches the Excel template with 100% accuracy in field placement and branding
- **SC-010**: The system operates correctly on desktop and tablet devices with screen sizes from 768px width and above

## Scope & Boundaries *(mandatory)*

### In Scope

- Digital form that replicates the Excel template layout and fields
- CSV-based Site ID lookup and auto-population
- Upload capability for up to 3 site images per form
- Real-time form validation with visual indicators
- PDF generation matching Excel template branding
- Email delivery system with retry logic
- Admin dashboard for instruction history management
- Data reload capability for tracker CSV updates
- Responsive design for desktop and tablet devices

### Out of Scope

- User authentication and authorization system (assumes trusted users only)
- Mobile phone responsive design (tablets and larger only)
- Editing previously submitted instructions
- Version control for tracker CSV changes
- Integration with external project management systems
- Support for file formats other than the provided Excel template
- Multi-language support
- Advanced reporting and analytics beyond the basic admin list
- Real-time collaboration features (multiple users editing same form)
- Offline mode or progressive web app capabilities

## Constraints, Assumptions & Dependencies *(mandatory)*

### Assumptions

- The Excel template file and CSV tracker are already available and properly formatted
- Only trusted users will have access to the form (no authentication required for MVP)
- Email API credentials (SendGrid, Resend, or similar) will be provided by the client
- The tracker CSV maintains a consistent structure with defined column headers
- Site IDs in the CSV are unique identifiers
- Users have modern browsers that support the responsive design breakpoints
- The company branding guidelines for PDF layout allow for digital replication of the Excel template
- Image files uploaded by users are from legitimate sources (no malware scanning required for MVP)
- The volume of instruction history records will not exceed 10,000 in the first deployment phase
- User names and company names for email signatures will be pre-configured or entered manually

### Dependencies

- Access to the Excel template file for exact layout replication
- Access to the master tracker CSV file structure and sample data
- Email API service credentials and documentation
- Company branding assets (logos, colors, fonts) for PDF generation
- PDF generation library or service that supports layout matching requirements

### Constraints

- PDF generation must complete in under 5 seconds
- System must be responsive for desktop and tablet only (minimum 768px width)
- Email sending must support multiple recipients and queue up to 3 retry attempts
- The form cannot be submitted until all mandatory fields pass validation
- Site images are limited to 3 per form submission
