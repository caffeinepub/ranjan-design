# Ranjan Design – Civil Engineering Design & Learning Assistant

## Current State

New project. No existing code.

## Requested Changes (Diff)

### Add

**App: Ranjan Design**
A civil engineering design and learning assistant focused on Indian residential buildings.

**Core Modes (chat-based interaction):**
1. Building Planning Mode – room planning, area statements, ventilation, zoning, staircase sizing, door/window schedule
2. Structural Concept Mode – column grid, beam sizing, slab thickness, footing type selection with IS code references
3. AutoCAD Assistant Mode – layer setup, step-by-step drawing commands, script workflow
4. Revit BIM Assistant Mode – modelling workflow, level/grid setup, family placement, schedule generation
5. Quantity Takeoff & Cost Estimation – concrete, steel, brickwork, plastering, flooring with Chennai ₹/sqft rates
6. Image Analysis Mode – floor plan and site photo analysis
7. General Question Mode – explain civil topics simply
8. Mistake Correction Mode – correct wrong calculations or concepts

**Features:**
- Chat interface with mode selector (user picks their mode or types freely)
- Language preference selector: English / Tamil / Tanglish
- Persistent chat session stored on backend (per anonymous session)
- Each chat message stored with role (user/assistant) and timestamp
- Assistant responses include IS code references where relevant
- Structural outputs always append the safety disclaimer note
- Image upload support for floor plan / site photo analysis
- Quick-action buttons for common queries (e.g. "Estimate my house", "Beam sizing help", "AutoCAD layers")

**Backend:**
- Store chat sessions (sessionId, messages array with role/content/timestamp)
- Store user language preference
- Create new session, add message, get session history
- Sessions identified by anonymous sessionId stored in frontend localStorage

**Frontend:**
- Professional civil engineering themed interface
- Sidebar with mode navigation
- Chat window with message bubbles
- Mode-specific input helpers (e.g. area input for estimation mode)
- Image upload widget
- Language toggle in header
- Safety disclaimer banner for structural outputs

### Modify
Nothing (new project).

### Remove
Nothing (new project).

## Implementation Plan

1. Backend: Motoko actor with chat session management (create session, add message, get history, store language pref)
2. Frontend: Chat UI with sidebar mode navigation, message thread, image upload, language selector
3. Frontend: AI response simulation with mode-aware responses referencing IS codes
4. Frontend: Quick-action prompt buttons for each mode
5. Frontend: Safety disclaimer auto-appended for structural mode responses
6. Deploy
