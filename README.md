# React Timeline Component

This project implements a **compact, interactive timeline** using React, supporting drag-and-drop, inline editing, zoom, and a visual scale of dates.

---

## Features

- **Compact lanes**: Items are arranged in horizontal lanes and only overlap when necessary.  
- **Drag & drop**: Users can move items to change their start and end dates.  
- **Inline editing**: Double-click on an item to edit its name directly.  
- **Zoom in/out**: Adjust the scale of the timeline to view more or fewer days.  
- **Visual enhancements**: Hover effects, shadows, a “today” line, and compact date scale.  
- **Automatic date scaling**: Only shows dates relevant to the timeline items to keep the interface clean.  

---

## Highlights

- Clean and user-friendly UI.  
- Real-time drag & drop updates.  
- Intuitive inline editing.  
- Responsive design with smooth zoom.  
- “Today” line for current date reference.  

---

## What I would improve

- Add a **tooltip showing the exact date** while dragging items.  
- Implement **snap-to-day or week boundaries** for precise item placement.  
- Enhance **mobile touch support** for drag-and-drop and zoom.  
- Optimize for **large datasets** with hundreds of items.  

---

## Design decisions

- Inspired by **Google Calendar and project management tools** for compact lanes and draggable events.  
- Date scale shows only days around the events to reduce clutter.  
- Hover and shadow effects provide **visual feedback**.  
- Zoom controls allow **flexible viewing** of short or long timelines.  
- Built with **pure React**, avoiding timeline libraries for maximum control and customization.  

---

## Testing considerations

- Unit tests for `assignLanes` to verify lane assignment logic.  
- Drag-and-drop tests across different zoom levels.  
- Inline editing tests for edge cases (empty names, long text, special characters).  
- Responsiveness tests on multiple devices and screen sizes.  
- Performance testing for very large datasets.  
- Accessibility testing: keyboard navigation, screen readers, color contrast.  

---

## Getting Started

1. Clone the repository.  
2. Install dependencies:

```bash
npm install
