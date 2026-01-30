# Drug Development Portfolio Dashboard - User Guide

## Table of Contents
1. [Introduction](#introduction)
2. [Getting Started](#getting-started)
3. [Dashboard Overview](#dashboard-overview)
4. [Filtering Programs](#filtering-programs)
5. [Viewing Program Details](#viewing-program-details)
6. [Editing Program Information](#editing-program-information)
7. [Understanding Metrics](#understanding-metrics)

## Introduction

The Drug Development Portfolio Dashboard is a comprehensive tool designed for clinical R&D portfolio managers to browse, filter, and manage drug development programs across various therapeutic areas and development phases.

### Key Features
- **Portfolio Overview**: View all programs at a glance with key metrics
- **Advanced Filtering**: Filter by phase, therapeutic area, risk level, and priority
- **Detailed Program Views**: Drill down into individual programs to see studies, milestones, and enrollment data
- **Role-Based Access**: Different permission levels for viewing and editing
- **Real-Time Metrics**: Track enrollment progress, study status, and milestone completion

## Getting Started

### Accessing the Dashboard
1. Navigate to the application URL in your web browser
2. You will be automatically logged in as a Portfolio Manager (demo mode)
3. The main dashboard displays all available programs

### User Roles
The system supports four user roles with different permissions:

- **Viewer**: Can browse and view all program information
- **Editor**: Can view and edit program metadata
- **Portfolio Manager**: Full access to view and edit programs
- **Admin**: Complete system access with administrative privileges

## Dashboard Overview

### Main Dashboard Components

#### Statistics Panel
At the top of the dashboard, you'll find four key metrics:
- **Total Programs**: Total number of programs in the portfolio
- **Filtered Results**: Number of programs matching current filters
- **Active Studies**: Total number of studies across all programs
- **Total Enrollment**: Cumulative patient enrollment across all programs

#### Filter Panel
The filter panel allows you to narrow down programs based on:
- **Search**: Free text search across program names, codes, descriptions, and indications
- **Development Phase**: Filter by specific development phase (Discovery through Post-Market)
- **Therapeutic Area**: Filter by therapeutic area (Oncology, Immunology, etc.)
- **Risk Level**: Filter by Low, Medium, or High risk
- **Priority**: Filter by Low, Medium, High, or Critical priority

#### Program Cards
Each program is displayed as a card showing:
- Program code and name
- Priority badge
- Description
- Therapeutic area and development phase
- Indication and program lead
- Enrollment progress bar
- Risk level and study count
- Last updated date

## Filtering Programs

### Using Filters

1. **Text Search**
   - Enter keywords in the search box
   - Searches across program names, codes, descriptions, and indications
   - Results update in real-time

2. **Phase Filter**
   - Select a specific development phase from the dropdown
   - Choose "All" to see programs in all phases

3. **Therapeutic Area Filter**
   - Select a specific therapeutic area
   - Choose "All" to see all therapeutic areas

4. **Risk and Priority Filters**
   - Use these to focus on high-priority or high-risk programs
   - Useful for executive reviews and risk management

5. **Clearing Filters**
   - Click "Clear All Filters" to reset all filters to default

### Pagination
- Programs are displayed 12 per page
- Use "Previous" and "Next" buttons to navigate
- Current page number is displayed between navigation buttons

## Viewing Program Details

### Accessing Program Details
Click on any program card to view detailed information.

### Program Detail Page Sections

#### 1. Program Header
- Program code and full name
- Detailed description
- Key attributes: Therapeutic area, phase, indication, mechanism
- Edit button (if you have edit permissions)

#### 2. Key Metrics
- Program Lead
- Risk Level (color-coded badge)
- Priority (color-coded badge)

#### 3. Overall Enrollment Progress
- Visual progress bar showing enrollment vs. target
- Total enrollment numbers and percentage
- Breakdown of active studies, patients enrolled, and total sites

#### 4. Associated Studies
Each study displays:
- Study ID (e.g., NCT number)
- Study title and status
- Phase and indication
- Number of sites
- Principal Investigator
- Enrollment progress bar
- Start date and estimated completion date

#### 5. Key Program Milestones
Each milestone shows:
- Milestone name and description
- Status (color-coded: Not Started, In Progress, Completed, Delayed, At Risk)
- Owner
- Target date
- Actual completion date (if completed)

## Editing Program Information

### Who Can Edit
Only users with Editor, Portfolio Manager, or Admin roles can edit program information.

### How to Edit

1. **Navigate to Program Detail Page**
   - Click on the program you want to edit

2. **Click "Edit Program" Button**
   - Located in the top-right corner of the program header

3. **Make Changes**
   - Currently, you can edit the program description
   - The description field becomes an editable text area

4. **Save or Cancel**
   - Click "Save Changes" to save your edits
   - Click "Cancel" to discard changes
   - A confirmation message will appear upon successful save

**Note**: In demo mode, changes are not persisted to a database. In production, changes would be saved to the backend system.

## Understanding Metrics

### Enrollment Progress
- **Green Bar**: Indicates current enrollment vs. target
- **Percentage**: Shows completion rate
- **Numbers**: Actual enrolled / Target enrollment

### Risk Levels
- **Low (Green)**: Program is on track with minimal risks
- **Medium (Yellow)**: Some risks identified, monitoring required
- **High (Red)**: Significant risks, immediate attention needed

### Priority Levels
- **Critical (Red)**: Highest priority, strategic importance
- **High (Orange)**: Important program, significant resources
- **Medium (Blue)**: Standard priority
- **Low (Gray)**: Lower priority or early-stage programs

### Study Status
- **Planning**: Study design and preparation phase
- **Recruiting**: Actively enrolling patients
- **Active**: Study ongoing, enrollment may be complete
- **Completed**: Study finished
- **On Hold**: Temporarily paused
- **Terminated**: Study stopped early

### Milestone Status
- **Not Started**: Milestone not yet begun
- **In Progress**: Currently working toward milestone
- **Completed**: Milestone achieved
- **Delayed**: Behind schedule
- **At Risk**: May not meet target date

## Best Practices

### For Portfolio Managers
1. **Regular Reviews**: Check the dashboard daily for updates
2. **Filter by Priority**: Focus on Critical and High priority programs
3. **Monitor Risk**: Pay special attention to High risk programs
4. **Track Enrollment**: Watch for programs falling behind enrollment targets
5. **Milestone Tracking**: Review delayed or at-risk milestones weekly

### For Viewers
1. **Use Filters**: Narrow down to your area of interest
2. **Bookmark Programs**: Keep track of programs you monitor regularly
3. **Check Updates**: Note the "Last Updated" date on program cards

## Troubleshooting

### Programs Not Appearing
- Check your filters - you may have active filters hiding programs
- Click "Clear All Filters" to reset

### Cannot Edit Program
- Verify you have Editor, Portfolio Manager, or Admin role
- Check with your system administrator if you need elevated permissions

### Data Not Updating
- Refresh your browser
- Clear browser cache if issues persist

## Support

For technical support or questions about the dashboard:
- Contact your IT department
- Email: support@example.com
- Internal documentation: [Link to internal wiki]

---

**Version**: 1.0  
**Last Updated**: January 2026  
**Maintained by**: Clinical R&D IT Team

