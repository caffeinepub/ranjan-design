export type AppMode =
  | "building-planning"
  | "structural-concept"
  | "autocad-assistant"
  | "revit-bim"
  | "cost-estimation"
  | "image-analysis"
  | "general-qa"
  | "mistake-correction";

const DISCLAIMER =
  "\n\n⚠️ **DISCLAIMER**\n\nFOR EDUCATIONAL AND PRELIMINARY DESIGN USE ONLY. FINAL DESIGN AND APPROVAL MUST BE DONE BY A LICENSED ENGINEER.";

function matchesKeywords(input: string, keywords: string[]): boolean {
  const lower = input.toLowerCase();
  return keywords.some((kw) => lower.includes(kw.toLowerCase()));
}

// ─── Building Planning Responses ─────────────────────────────────────────────
const buildingPlanningResponses: Array<{
  keywords: string[];
  response: string;
}> = [
  {
    keywords: ["room", "size", "dimension", "bedroom", "living", "kitchen"],
    response: `## Room Size Recommendations (IS/NBC Standards)

**Standard Minimum Room Sizes for Indian Residential Buildings:**

| Room Type | Minimum Size | Recommended Size |
|-----------|-------------|-----------------|
| Master Bedroom | 3.0 × 3.6 m (108 sqft) | 3.6 × 4.2 m (162 sqft) |
| Bedroom | 2.7 × 3.0 m (90 sqft) | 3.0 × 3.6 m (108 sqft) |
| Living / Drawing | 3.0 × 4.5 m (135 sqft) | 3.6 × 5.4 m (194 sqft) |
| Dining Room | 2.4 × 3.0 m (72 sqft) | 3.0 × 3.6 m (108 sqft) |
| Kitchen | 1.8 × 2.4 m (43 sqft) | 2.4 × 3.0 m (72 sqft) |
| Bathroom | 1.2 × 1.5 m (18 sqft) | 1.5 × 2.1 m (32 sqft) |
| Toilet (WC) | 0.9 × 1.2 m (11 sqft) | 1.2 × 1.5 m (18 sqft) |
| Pooja Room | 1.5 × 1.8 m (27 sqft) | 2.0 × 2.4 m (48 sqft) |

**References:** NBC 2016 Part 3, TNCDBR (Tamil Nadu Combined Development and Building Rules)

**Practical Tip:** For a standard 2BHK Indian home, plan for approximately **1000–1200 sqft** of built-up area to accommodate comfortable room sizes with adequate circulation space.`,
  },
  {
    keywords: ["staircase", "stair", "step", "riser", "tread", "landing"],
    response: `## Staircase Design (IS 875 / NBC 2016)

**Standard Staircase Dimensions for Residential Buildings:**

### Step Dimensions
- **Riser height:** 150 mm to 175 mm (ideal: 165 mm)
- **Tread width:** 250 mm to 300 mm (ideal: 275 mm)
- **Rule of thumb:** 2R + T = 600 mm to 640 mm

### Width Requirements
- **Minimum width:** 900 mm (NBC 2016)
- **Recommended:** 1050 mm to 1200 mm
- **Premium residential:** 1200 mm to 1500 mm

### Headroom
- **Minimum:** 2100 mm clear headroom throughout staircase

### Number of Steps for G+1
- Floor-to-floor height: 3000 mm (typical)
- With riser 165 mm: 3000 / 165 = **18 risers** (split into 2 flights of 9)
- Landing width: minimum 900 mm

### Plan Space Required
For straight staircase (10 steps per flight):
- **Length:** 10 × 275 mm = 2750 mm
- **Width:** 1050 mm
- **Total area:** ~3.0 × 1.1 m

**Practical Tip:** Dog-leg staircase is most space-efficient for Indian homes. Place staircase near entrance lobby, away from kitchen and bedrooms.`,
  },
  {
    keywords: ["ventilation", "window", "air", "light", "opening"],
    response: `## Ventilation & Natural Lighting Rules

**NBC 2016 Requirements for Residential Buildings:**

### Window Area Requirements
- **Minimum window area** = **1/10th of floor area** (10%)
- **Minimum ventilator area** = 1/20th of floor area (5%)
- **For bedrooms:** 10–15% of floor area recommended

### Example Calculation
For a bedroom of 12 m² (3.0 × 4.0 m):
- Required window area = 12 × 0.10 = **1.2 m²**
- A 1.2 m × 1.0 m window = 1.2 m² ✓ (just meets minimum)
- Better: 1.5 m × 1.0 m window = 1.5 m² ✓ (comfortable ventilation)

### Room-wise Recommendations
| Room | Min Window Area | Placement |
|------|----------------|-----------|
| Bedroom | 10–15% of floor area | Opposite/adjacent walls |
| Living Room | 12–18% of floor area | Cross-ventilation preferred |
| Kitchen | 15–20% of floor area | Exhaust direction preferred |
| Bathroom | 5–10% or mechanical ventilation | High position |

### Cross-Ventilation Tips
- Place windows on **opposite walls** for cross-ventilation
- Align doors and windows for air flow path
- Avoid placing beds directly in front of windows

**Practical Tip:** In Chennai climate, orient living and bedrooms facing **North or East** to avoid harsh afternoon western sun.`,
  },
  {
    keywords: ["area", "statement", "floor plan", "total area", "plinth"],
    response: `## Area Statement for Typical Indian Residential Building

**Sample Area Statement — G+1 Duplex House (Plot: 30 × 40 ft = 1200 sqft)**

### Ground Floor
| Space | Dimensions (ft) | Area (sqft) |
|-------|----------------|-------------|
| Entrance Porch | 8 × 6 | 48 |
| Living + Dining | 16 × 18 | 288 |
| Kitchen | 10 × 12 | 120 |
| Utility/Store | 6 × 8 | 48 |
| Master Bedroom | 14 × 12 | 168 |
| Master Toilet | 6 × 8 | 48 |
| Common Toilet | 5 × 7 | 35 |
| Pooja Room | 6 × 6 | 36 |
| Staircase | 10 × 5 | 50 |
| **Ground Floor Total** | | **841 sqft** |

### First Floor
| Space | Dimensions (ft) | Area (sqft) |
|-------|----------------|-------------|
| Bedroom 2 | 14 × 12 | 168 |
| Bedroom 3 | 12 × 11 | 132 |
| Common Toilet | 6 × 8 | 48 |
| Attached Toilet | 6 × 8 | 48 |
| Family Living | 14 × 12 | 168 |
| Terrace/Balcony | 10 × 8 | 80 |
| **First Floor Total** | | **644 sqft** |

**Total Built-up Area: ~1485 sqft (G+1)**

**Practical Tip:** In Chennai/Tamil Nadu, CMDA/DTCP permit typically allows 75–90% of plot area as ground coverage. Always check local FSI/FAR before finalizing plan.`,
  },
  {
    keywords: ["door", "window", "schedule", "size"],
    response: `## Door & Window Schedule

**Standard Sizes for Indian Residential Buildings:**

### Door Schedule
| Mark | Type | Size (W×H) | Location | Material |
|------|------|-----------|----------|---------|
| D1 | Main Door | 1050×2100 mm | Entrance | Teak/UPVC |
| D2 | Bedroom Door | 900×2100 mm | Bedrooms | Flush/Panel |
| D3 | Bathroom Door | 750×2100 mm | Toilets | Waterproof |
| D4 | Kitchen Door | 900×2100 mm | Kitchen | Flush |
| D5 | Pooja Room | 750×2100 mm | Pooja | Carved Wood |

### Window Schedule
| Mark | Type | Size (W×H) | Sill Height | Location |
|------|------|-----------|-------------|----------|
| W1 | Bedroom Window | 1200×1200 mm | 750 mm | Bedrooms |
| W2 | Living Window | 1500×1500 mm | 600 mm | Living Room |
| W3 | Kitchen Window | 1050×1050 mm | 900 mm | Kitchen |
| W4 | Bathroom Ventilator | 600×600 mm | 1800 mm | Bathrooms |
| W5 | Staircase Ventilator | 600×900 mm | 600 mm | Staircase |

**Reference:** IS 1038, IS 1081, NBC 2016 Part 3

**Practical Tip:** Use UPVC frames in Chennai for better thermal insulation and salt-air resistance near coastal areas.`,
  },
];

// ─── Structural Concept Responses ────────────────────────────────────────────
const structuralResponses: Array<{ keywords: string[]; response: string }> = [
  {
    keywords: ["column", "size", "dimension", "grid"],
    response: `## Column Sizing — Preliminary Concept (IS 456:2000)

**Typical Column Sizes for G+2 Indian Residential Buildings:**

### Recommended Column Sizes
| Building Type | Column Size | Grade |
|--------------|------------|-------|
| G+0 (Single floor) | 230 × 230 mm | M20 |
| G+1 | 230 × 350 mm | M20 |
| G+2 | 230 × 450 mm | M25 |
| G+3 | 300 × 500 mm | M25 |

### Typical Column Grid for 30×40 ft Plot
\`\`\`
     A        B        C
 1 ──●────────●────────●──
     |   3.6m |   3.6m |
 2 ──●────────●────────●──
     |   3.6m |   3.6m |
 3 ──●────────●────────●──
     |   3.6m |   3.6m |
 4 ──●────────●────────●──
\`\`\`
*Grid spacing: 3.0m to 4.5m typical*

### Thumb Rules (IS 456)
- **Minimum column size:** 230 mm × 230 mm
- **Slenderness ratio:** Leff/b ≤ 30
- **Steel percentage:** 1% to 4% of gross area
- **Minimum steel:** 4 bars of 12mm dia

**Reference:** IS 456:2000 Clause 26.5.3, SP 16${DISCLAIMER}`,
  },
  {
    keywords: ["beam", "depth", "span", "size", "joist"],
    response: `## Beam Sizing — Preliminary Concept (IS 456:2000)

**Preliminary Beam Depth Based on Span:**

### Thumb Rules
- **Simply supported beam:** Depth = Span ÷ 12 to Span ÷ 15
- **Continuous beam:** Depth = Span ÷ 15 to Span ÷ 18
- **Cantilever beam:** Depth = Span ÷ 7

### Example Calculations
| Span | Simply Supported | Continuous | Width |
|------|-----------------|------------|-------|
| 3.0 m | 200–250 mm | 170–200 mm | 230 mm |
| 3.6 m | 240–300 mm | 200–240 mm | 230 mm |
| 4.5 m | 300–375 mm | 250–300 mm | 230 mm |
| 5.0 m | 333–416 mm | 278–333 mm | 230–300 mm |

### Beam Reinforcement Thumb Rule
- **Main bars:** 2–4 bars of 16–20 mm dia (bottom)
- **Hanger bars:** 2 bars of 12 mm dia (top)
- **Stirrups:** 8 mm dia @ 150 mm c/c (zone near support)

### Plinth Beam
- Size: 230 × 300 mm minimum
- Steel: 4 bars of 12 mm dia + 8 mm stirrups @ 150 c/c

**Reference:** IS 456:2000 Clause 23.2.1, SP 34${DISCLAIMER}`,
  },
  {
    keywords: ["slab", "thickness", "one-way", "two-way", "flat"],
    response: `## Slab Thickness — Preliminary Concept (IS 456:2000)

**Minimum Slab Thickness Based on Span:**

### One-Way Slab
- **Rule:** Thickness = Short span ÷ 30
- Example: 3.5 m span → 3500 ÷ 30 = **117 mm → Use 125 mm**

### Two-Way Slab
- **Rule:** Thickness = Short span ÷ 35
- Example: 3.6 × 4.5 m → 3600 ÷ 35 = **103 mm → Use 125 mm**

### Practical Sizes for Indian Homes
| Span Range | Slab Type | Thickness |
|-----------|-----------|-----------|
| < 3.0 m | One-way | 100–110 mm |
| 3.0–4.0 m | One-way/Two-way | 125 mm |
| 4.0–5.0 m | Two-way | 140–150 mm |
| 5.0–6.0 m | Two-way | 150–175 mm |

### Reinforcement Thumb Rule
- **Main bars:** 8–10 mm dia @ 150 mm c/c (at bottom)
- **Distribution bars:** 8 mm dia @ 200 mm c/c
- **Temperature steel:** 0.12% of gross area (Fe 415)

### Cover Requirements (IS 456 Clause 26.4)
- **Mild exposure (interior):** 20 mm
- **Moderate exposure (roof):** 30 mm
- **Severe exposure (coastal):** 45 mm

**Reference:** IS 456:2000 Clause 23, SP 16${DISCLAIMER}`,
  },
  {
    keywords: ["footing", "foundation", "soil", "raft", "isolated", "strap"],
    response: `## Foundation / Footing Selection (IS 1904:1986)

**Foundation Type Selection Based on Soil Condition:**

| Soil Type | Safe Bearing Capacity | Recommended Foundation |
|-----------|----------------------|----------------------|
| Hard rock | > 300 kN/m² | Isolated footing |
| Dense gravel | 250–300 kN/m² | Isolated footing |
| Compact sand | 100–200 kN/m² | Isolated footing |
| Stiff clay | 100–150 kN/m² | Isolated or strip |
| Medium clay | 50–100 kN/m² | Strip or raft |
| Soft clay | < 50 kN/m² | Raft foundation |
| Filled ground | Variable | Pile foundation |

### Isolated Footing Size (Thumb Rule)
For column 230×450 mm carrying ~500 kN load on medium soil (100 kN/m²):
- Footing area = 500 ÷ 100 = **5 m²**
- Size: **2.2 × 2.2 m** (provide 2.25 × 2.25 m)
- Depth: **1.2 to 1.5 m below ground level** (below zone of vegetation)

### Raft Foundation
- Used when SBC < 50 kN/m² or columns are closely spaced
- Thickness: 200–300 mm minimum
- Top of raft: 600 mm below GL typically

### Pile Foundation
- Suitable for soft/loose soils with poor bearing capacity
- 250 mm or 300 mm dia bored piles for residential
- Depth: 5–10 m typically (varies by soil profile)

**Reference:** IS 1904:1986, IS 2950 (Raft), IS 2911 (Piles)${DISCLAIMER}`,
  },
];

// ─── Cost Estimation Responses ───────────────────────────────────────────────
const costEstimationResponses: Array<{
  keywords: string[];
  response: string;
}> = [
  {
    keywords: ["estimate", "cost", "g+1", "duplex", "1 floor", "first floor"],
    response: `## Cost Estimate — G+1 Residential Building (Chennai Rates 2024)

**Assumptions:** Plot 30×40 ft (1200 sqft), Built-up area ~1500 sqft per floor

### Built-up Area: ~3000 sqft (G+1)

### Construction Cost Estimate

| Item | Rate/sqft | Amount |
|------|----------|--------|
| Basic Construction (Civil) | ₹1,800 | ₹27,00,000 |
| Flooring (Vitrified tiles) | ₹200 | ₹3,00,000 |
| Doors & Windows | ₹180 | ₹2,70,000 |
| Electrical Work | ₹120 | ₹1,80,000 |
| Plumbing & Sanitary | ₹100 | ₹1,50,000 |
| Painting | ₹80 | ₹1,20,000 |
| Miscellaneous (5%) | — | ₹1,86,000 |
| **TOTAL (Basic)** | **~₹2,480/sqft** | **₹39,06,000** |

### Rate Breakdown by Grade
| Grade | Rate/sqft | Total (3000 sqft) |
|-------|----------|-------------------|
| Economy | ₹1,600–1,800 | ₹48L–54L |
| Standard | ₹2,000–2,500 | ₹60L–75L |
| Premium | ₹2,800–3,500 | ₹84L–1.05Cr |
| Luxury | ₹4,000+ | ₹1.2Cr+ |

*Note: Land cost excluded. GST applicable on materials.*

**Practical Tip:** Get minimum 3 contractor quotes. BOQ-based contracts are safer than lump-sum for quality control.`,
  },
  {
    keywords: ["concrete", "volume", "m20", "m25", "mix"],
    response: `## Concrete Quantity Estimation

**For G+1 House (Built-up: 1000 sqft per floor, ~180 sqm total)**

### Structural Concrete Volumes (Approximate)

| Element | Volume | Grade |
|---------|--------|-------|
| Footings (10 nos) | 7.5 m³ | M20 |
| Plinth beam | 3.2 m³ | M20 |
| Columns (10 nos, G+1) | 4.8 m³ | M25 |
| Ground floor beams | 5.5 m³ | M20 |
| Ground floor slab (90 m²) | 11.25 m³ | M20 |
| First floor beams | 5.5 m³ | M20 |
| First floor slab (90 m²) | 11.25 m³ | M20 |
| Staircase | 2.0 m³ | M20 |
| **TOTAL** | **~51 m³** | — |

### Material for M20 Concrete (per m³)
| Material | Quantity | Unit |
|----------|----------|------|
| Cement (OPC 53) | 8.0 bags | 50 kg bag |
| Sand (Zone II) | 0.44 | m³ |
| 20mm Aggregate | 0.88 | m³ |
| Water | 160 | litres |

### Ready-Mix Concrete (Chennai Rates)
- **M20 RMC:** ₹4,800–5,500/m³
- **M25 RMC:** ₹5,200–6,000/m³

**Total Concrete Cost (51 m³ M20):** ~₹2.5–2.8 Lakhs

**Practical Tip:** For G+1 residential, prefer M25 for all columns and M20 for slabs and beams. Use OPC 53 grade cement for structural work.`,
  },
  {
    keywords: ["steel", "rebar", "tmt", "reinforcement", "bar", "quantity"],
    response: `## Steel / Rebar Quantity Estimation

**For G+1 House (Built-up: ~1800 sqft total)**

### Steel Quantity by Element

| Element | Steel % | Volume (m³) | Steel (kg) |
|---------|---------|-------------|-----------|
| Footings | 0.8% | 7.5 | 474 |
| Columns | 2.5% | 4.8 | 940 |
| Plinth Beam | 1.5% | 3.2 | 376 |
| Floor Beams | 1.5% | 11.0 | 1,286 |
| Slabs | 0.7% | 22.5 | 1,236 |
| Staircase | 1.2% | 2.0 | 188 |
| **TOTAL** | — | — | **~4,500 kg** |

### Steel Thumb Rule
- **Total steel for G+1 house:** 4–5 kg per sqft of built-up area
- For 1800 sqft: 1800 × 4.5 = **~8,100 kg (8.1 MT)**

### TMT Steel Grades & Uses
| Grade | Yield Strength | Use |
|-------|---------------|-----|
| Fe 415 | 415 N/mm² | General RCC work |
| Fe 500 | 500 N/mm² | Columns, beams (preferred) |
| Fe 500D | 500 N/mm² | Seismic zones (ductile) |
| Fe 550 | 550 N/mm² | Heavy structures |

### Current Rates (Chennai, 2024)
- **Fe 500D TMT:** ₹58,000–65,000/MT
- **For 8 MT:** ~₹4.8–5.2 Lakhs

**Practical Tip:** Always insist on TMT Fe 500D (ductile) for buildings in earthquake zones II and above. Ask for mill test certificate.`,
  },
  {
    keywords: ["brick", "masonry", "block", "wall", "quantity"],
    response: `## Brickwork Quantity Estimation

**For G+1 House (Built-up: ~1800 sqft, Wall Length ~250 running meters)**

### Wall Areas (Approximate)

| Wall Type | Length (m) | Height (m) | Area (m²) |
|-----------|-----------|-----------|----------|
| External walls (230mm) | 80 | 3.0 | 240 |
| Internal walls (115mm) | 120 | 3.0 | 360 |
| First floor (all) | 200 | 3.0 | 600 |
| Less: Openings (20%) | — | — | -240 |
| **Net Wall Area** | | | **~960 m²** |

### Material Quantities
| Material | Quantity | Unit |
|----------|----------|------|
| Bricks (230×115×75mm) | ~76,800 | Nos |
| Cement mortar (1:6) | ~19.2 | m³ |
| Cement (bags) | ~115 | 50kg bag |
| Sand | ~20 | m³ |

### Block Work vs Brick Work (Chennai comparison)
| Type | Rate | Pros |
|------|------|------|
| Clay brick (conventional) | ₹45–55/sqft | Traditional, good thermal |
| AAC block (Aerocon) | ₹50–65/sqft | Lightweight, faster, good insulation |
| Red brick (burnt) | ₹42–50/sqft | Local, economical |

**Total Brickwork Cost:** ₹48,000–62,000 (96 m² × ₹500–650)

**Practical Tip:** AAC blocks (Aerocon/Siporex) are increasingly preferred in Chennai for reduced dead load, better thermal comfort, and faster construction.`,
  },
];

// ─── AutoCAD Responses ────────────────────────────────────────────────────────
const autocadResponses: Array<{ keywords: string[]; response: string }> = [
  {
    keywords: ["layer", "setup", "layers", "create"],
    response: `## AutoCAD Layer Setup for Floor Plan Drawing

**Standard Layer Setup for Indian Residential Floor Plans:**

### Step-by-Step Layer Creation Commands

\`\`\`
Command: LA  (or LAYER)
→ New Layer button (or type N)

Layer Name Setup:
\`\`\`

\`\`\`
LAYER NAME     | COLOR | LINETYPE      | USE
---------------|-------|---------------|------------------
A-WALL         |   7   | Continuous    | Walls
A-WALL-DIMS    |   3   | Continuous    | Wall dimensions
A-COLUMN       |   5   | Continuous    | Columns/pillars
A-DOOR         |   2   | Continuous    | Door openings
A-WINDOW       |   4   | Continuous    | Windows
A-FURNITURE    |   8   | Continuous    | Furniture
A-HATCH        |  50   | Continuous    | Hatch patterns
A-TEXT         |   7   | Continuous    | Labels & text
A-DIMS         |   3   | Continuous    | Dimensions
A-GRID         | 150   | Dashdot       | Column grid
A-CENTERLINE   |   1   | Center2       | Center lines
A-BOUNDARY     |  30   | Continuous    | Plot boundary
\`\`\`

### Quick LISP Command to Auto-Create Layers:
\`\`\`lisp
(setq layer-list '(
  ("A-WALL" 7)("A-COLUMN" 5)("A-DOOR" 2)
  ("A-WINDOW" 4)("A-GRID" 150)("A-DIMS" 3)
))
(foreach l layer-list
  (command "LAYER" "N" (car l) "C" (cadr l) (car l) ""))
\`\`\`

**Practical Tip:** Use AIA (American Institute of Architects) layer naming convention. The "A-" prefix means Architectural category. This keeps drawings organized when shared with structural and MEP consultants.`,
  },
  {
    keywords: ["column", "grid", "draw", "line", "axes"],
    response: `## Drawing Column Grid in AutoCAD

**Step-by-Step Column Grid Drawing:**

### Setup
\`\`\`
1. Set layer: A-GRID (dashdot line, color 150)
2. Set LTSCALE = 10 (for 1:100 drawing scale)
\`\`\`

### Draw Horizontal Grid Lines
\`\`\`
Command: LINE
Specify first point: 0,0
Specify next point: @12000,0   (total width)
[Enter to end]

Command: OFFSET
Specify offset distance: 3600
Select object: [pick the line]
Specify side to offset: [click above]
[Repeat 3 times for 4 grid lines @ 3600mm]
\`\`\`

### Draw Vertical Grid Lines
\`\`\`
Command: LINE
First point: 0,0
Next point: @0,9000   (total depth)
[Enter]

Command: OFFSET
Distance: 3600
[Repeat for all column lines]
\`\`\`

### Add Grid Bubble Labels
\`\`\`
Command: CIRCLE
Center: [click at end of grid line]
Radius: 200

Command: TEXT / MTEXT
Height: 300
Content: A (or 1, 2, 3 for horizontal)
\`\`\`

### Draw Column Symbols
\`\`\`
Command: RECTANG
First corner: [grid intersection - offset by half column size]
Opposite corner: @230,450
Command: HATCH → Pattern: ANSI31 → Select columns
\`\`\`

**Practical Tip:** Use ARRAY command to quickly replicate columns at regular grid intervals. Save column grid as a BLOCK (WBLOCK command) for reuse across floor plans.`,
  },
  {
    keywords: ["wall", "external", "internal", "draw", "polyline"],
    response: `## Drawing Walls in AutoCAD (MLINE Method)

**Method 1: MLINE (Multiline) — Recommended for walls**

### Setup MLSTYLE
\`\`\`
Command: MLSTYLE
→ New → Name: WALL-230
→ Element properties: offset +115, -115
→ Save & Load

Command: MLINE
Justification: Zero (middle of wall)
Scale: 230 (for 230mm wall)
Style: WALL-230
\`\`\`

### Drawing External Walls
\`\`\`
Command: ML (MLINE)
Start point: 0,0
Next points: @8500,0 → @0,6000 → @-8500,0 → Close
\`\`\`

**Method 2: OFFSET from centerline**

### Step-by-Step
\`\`\`
1. Draw centerline on A-GRID layer
Command: LINE → draw wall centerlines

2. Offset to create wall thickness
Command: OFFSET
Distance: 115 (half of 230mm wall)
[Offset both sides of centerline]

3. Clean wall corners
Command: FILLET → Radius: 0
[Trim/fillet all wall intersections]

4. Use TRIM to clean openings
Command: TRIM → select cutting edges → trim wall lines
\`\`\`

### Key AutoCAD Shortcuts for Floor Plans
\`\`\`
L = LINE          O = OFFSET       TR = TRIM
F = FILLET        E = ERASE        M = MOVE
CO = COPY         RO = ROTATE      MI = MIRROR
H = HATCH         DIM = DIMENSION  T = TEXT
\`\`\`

**Practical Tip:** Use 1:100 drawing scale (DIMSCALE = 100). Set UNITS to millimeters. Use OSNAP modes: Endpoint, Midpoint, Intersection always ON.`,
  },
  {
    keywords: ["shortcut", "command", "keys", "keyboard"],
    response: `## Essential AutoCAD Shortcuts for Civil Engineers

### Drawing Commands
\`\`\`
L    = LINE             PL   = POLYLINE
C    = CIRCLE           A    = ARC
REC  = RECTANGLE        EL   = ELLIPSE
SPL  = SPLINE           POL  = POLYGON
\`\`\`

### Modify Commands
\`\`\`
E    = ERASE            CO   = COPY
M    = MOVE             RO   = ROTATE
SC   = SCALE            MI   = MIRROR
O    = OFFSET           TR   = TRIM
EX   = EXTEND           BR   = BREAK
F    = FILLET           CHA  = CHAMFER
\`\`\`

### View Commands
\`\`\`
Z+E  = ZOOM EXTENTS     Z+A  = ZOOM ALL
P    = PAN              R    = REDRAW
RE   = REGEN            3DO  = 3DORBIT
\`\`\`

### Annotation & Dimension
\`\`\`
DLI  = DIMLINEAR        DAL  = DIMALIGNED
DAR  = DIMARC           DDI  = DIMDIAMETER
DRA  = DIMRADIUS        DAN  = DIMANGULAR
MT   = MTEXT            T    = TEXT
LE   = QLEADER          AT   = ATTDEF
\`\`\`

### Object Properties
\`\`\`
CH   = PROPERTIES       LA   = LAYER
LT   = LINETYPE         COL  = COLOR
MA   = MATCHPROP        TP   = TOOLPALETTES
\`\`\`

### Blocks & External References
\`\`\`
B    = BLOCK            I    = INSERT
W    = WBLOCK           XR   = XREF
BE   = BEDIT            X    = EXPLODE
\`\`\`

**Practical Tip:** Create custom tool palettes for frequently used blocks like doors, windows, columns, sanitary fixtures. Saves 30–40% drawing time!`,
  },
];

// ─── Revit BIM Responses ──────────────────────────────────────────────────────
const revitResponses: Array<{ keywords: string[]; response: string }> = [
  {
    keywords: ["level", "setup", "floors", "elevation"],
    response: `## Revit Level Setup for G+2 Indian Residential Building

**Step-by-Step Level Configuration:**

### 1. Open Level Tool
\`\`\`
Manage tab → Levels → Edit Levels
— OR —
Architecture tab → Datum panel → Level
\`\`\`

### 2. Rename and Set Elevations
\`\`\`
Level Name        | Elevation  | Notes
------------------|-----------|-----------------------------
GROUND LEVEL      | 0.0 m     | Reference datum
PLINTH LEVEL      | +0.45 m   | Top of plinth above GL
GROUND FLOOR FF   | +0.45 m   | Finished floor level
LINTEL LEVEL      | +2.10 m   | Lintel/fanlight level
FLOOR 1 SOFFIT    | +3.00 m   | Bottom of first floor slab
FIRST FLOOR FF    | +3.15 m   | First floor finished floor
SECOND FLOOR FF   | +6.15 m   | Second floor finished floor
TERRACE LEVEL     | +9.15 m   | Roof/terrace slab
PARAPET TOP       | +9.90 m   | Top of parapet wall
\`\`\`

### 3. Floor-to-Floor Height Calculation
- **Structural depth:** 125mm slab + 400mm beam = 525mm
- **Floor finish:** 50mm topping
- **Clear height:** 2800–3000mm (minimum per NBC 2016: 2750mm)
- **Total floor-to-floor:** ~3150–3300mm

### 4. Link Levels to Views
\`\`\`
View Properties → Associated Level → assign each floor plan view to its level
\`\`\`

**Practical Tip:** Always set the GROUND LEVEL datum at ±0.000 and build up. Keep level names consistent — they drive sheet titles, schedules, and sections automatically.`,
  },
  {
    keywords: ["grid", "column grid", "axes", "revit"],
    response: `## Revit Grid Setup for Indian Residential Building

**Step-by-Step Grid Line Configuration:**

### 1. Access Grid Tool
\`\`\`
Architecture tab → Datum panel → Grid (shortcut: GR)
\`\`\`

### 2. Draw Grid Lines
\`\`\`
Step 1: Open Site Plan or Ground Floor Plan view
Step 2: Architecture → Grid tool
Step 3: Draw horizontal lines first (left to right)
        Label them: 1, 2, 3, 4... (bottom to top)
Step 4: Draw vertical lines (bottom to top)
        Label them: A, B, C, D... (left to right)
\`\`\`

### 3. Grid Spacing (Typical for 30×40 ft plot)
\`\`\`
Vertical Grids (A–D):
A = 0.000 m
B = 3.600 m
C = 7.200 m
D = 10.800 m (30 ft ≈ 9.14 m, adjust)

Horizontal Grids (1–5):
1 = 0.000 m
2 = 3.050 m
3 = 6.100 m
4 = 9.150 m
5 = 12.200 m (40 ft ≈ 12.19 m)
\`\`\`

### 4. Grid Properties
\`\`\`
- Head style: choose circle with number/letter
- Grid bubble size: 6–8mm in sheet
- Grid end extension: 1000mm beyond last element
\`\`\`

### 5. 3D Extents & Propagation
\`\`\`
Select all grids → Propagate Extents
→ Select all levels → OK
(Grids will appear in all floor plan views)
\`\`\`

**Practical Tip:** Name grids before placing any structural elements — renaming later won't update all references automatically in all views.`,
  },
  {
    keywords: ["wall", "model", "family", "place", "element"],
    response: `## Revit Wall Modeling Workflow

**Creating Walls for Indian Residential Building:**

### 1. Wall Types Setup
\`\`\`
Architecture → Build → Wall → Wall: Structural / Architectural

Create wall types:
• External 230mm Wall: 12mm plaster + 230mm brick + 12mm plaster
• Internal 115mm Wall: 12mm plaster + 115mm brick + 12mm plaster
• Retaining Wall: 300mm RC wall
\`\`\`

### 2. Wall Type Editor
\`\`\`
Edit Type → Edit Structure:
Layer 1: Finish 1 (Plaster, OPC) - 12mm
Layer 2: Core Boundary
Layer 3: Structure (Brick Masonry) - 230mm
Layer 4: Core Boundary
Layer 5: Finish 2 (Plaster, OPC) - 12mm
Total: 254mm (nominal 230mm wall)
\`\`\`

### 3. Drawing Walls
\`\`\`
Shortcut: WA (Wall Architectural) or WS (Wall Structural)
Options bar:
• Height: Floor level to floor level (use level names)
• Location Line: Wall Centerline (or finish face)
• Chain: ON for continuous wall drawing
\`\`\`

### 4. Place Doors & Windows
\`\`\`
Architecture → Door (shortcut: DR)
• Select door family (e.g., Single-Flush)
• Tag on Placement: yes
• Click on wall to place at centerline

Architecture → Window (shortcut: WN)
• Select window type
• Set sill height in properties panel
• Click on wall
\`\`\`

**Practical Tip:** Use "Pick Lines" wall drawing method and pick the AutoCAD imported DWG lines — much faster than drawing from scratch. Import CAD under Architecture → Import CAD.`,
  },
  {
    keywords: ["schedule", "generate", "takeoff", "quantity", "extract"],
    response: `## Revit Schedule Generation (BOQ / Quantity Takeoff)

**Generating Schedules for Indian Residential Projects:**

### 1. Create a Door Schedule
\`\`\`
View tab → Schedules → Schedule/Quantities
→ Category: Doors
→ Fields to include:
   • Type Mark (D1, D2, etc.)
   • Width
   • Height
   • Level
   • Count
   • Frame Material
   • Comments
\`\`\`

### 2. Room Schedule (Area Statement)
\`\`\`
View tab → Schedules → Schedule/Quantities
→ Category: Rooms
→ Fields:
   • Name (Bedroom, Kitchen, etc.)
   • Level
   • Area (auto-calculated)
   • Perimeter
   • Comments
→ Sorting: By Level, then by Name
\`\`\`

### 3. Material Takeoff (Concrete/Steel)
\`\`\`
View → Schedules → Material Takeoff
→ Category: Structural Framing (Beams)
→ Fields:
   • Family and Type
   • Length
   • Volume (auto)
   • Area
\`\`\`

### 4. Export to Excel
\`\`\`
Schedule view → Export → Reports → Schedule
→ Format: Tab-delimited or Excel
→ Open in Excel → format as BOQ
\`\`\`

### 5. Key Schedules for Indian Residential Projects
\`\`\`
✓ Room/Area Schedule
✓ Door & Window Schedule  
✓ Column Schedule (size, level, rebar)
✓ Beam Schedule (size, span, type)
✓ Structural Column Schedule
✓ Material Takeoff (Concrete volume)
\`\`\`

**Practical Tip:** Schedule "Shared Parameters" allow you to add custom fields like IS code reference, contractor remarks, approval status — very useful for Indian project documentation.`,
  },
];

// ─── General Q&A Responses ────────────────────────────────────────────────────
const generalQAResponses: Array<{ keywords: string[]; response: string }> = [
  {
    keywords: ["m20", "m25", "m30", "concrete", "mix", "grade"],
    response: `## Concrete Mix Design — M20 and M25

**Understanding Concrete Grade Designation:**

The "M" stands for **Mix** and the number indicates the **characteristic compressive strength** at 28 days (in N/mm²).

### Nominal Mix Proportions (IS 456:2000 Table 9)
| Grade | Cement : Sand : Aggregate | Water/Cement Ratio | Compressive Strength |
|-------|--------------------------|-------------------|---------------------|
| M10 | 1 : 3 : 6 | 0.60 | 10 N/mm² |
| M15 | 1 : 2 : 4 | 0.55 | 15 N/mm² |
| **M20** | **1 : 1.5 : 3** | **0.55** | **20 N/mm²** |
| **M25** | **1 : 1 : 2** | **0.50** | **25 N/mm²** |
| M30 | Design Mix | 0.45 | 30 N/mm² |

### When to Use Which Grade
| Grade | Application |
|-------|-------------|
| M15 | PCC (Plain cement concrete) — blinding, filling |
| M20 | Slabs, beams, footings (minimum for RCC per IS 456) |
| M25 | Columns, high-stress beams, exposed foundations |
| M30+ | High-rise, prestressed, bridges |

### Curing Period (IS 456:2000 Clause 13.5)
- **Minimum curing:** 7 days
- **OPC cement:** 7 days wet curing
- **PPC/PSC cement:** 10 days wet curing
- **Hot/dry weather:** increase by 50%

**Reference:** IS 456:2000 Clause 9, IS 10262:2019 (Mix Design)

**Practical Tip:** Never add extra water to fresh concrete on site. Each 10 litre of extra water reduces compressive strength by ~1 N/mm².`,
  },
  {
    keywords: ["tmt", "steel", "fe415", "fe500", "grade", "reinforcement"],
    response: `## TMT Steel Grades — Complete Guide

**TMT (Thermo-Mechanically Treated) Steel Bars:**

### Grade Comparison (IS 1786:2008)
| Grade | Yield Strength | UTS | Elongation | Ductility | IS Code |
|-------|---------------|-----|-----------|-----------|---------|
| Fe 415 | 415 N/mm² | 485 N/mm² | 14.5% | Moderate | IS 1786 |
| **Fe 500** | **500 N/mm²** | **545 N/mm²** | **12%** | Good | IS 1786 |
| **Fe 500D** | **500 N/mm²** | **565 N/mm²** | **16%** | High | IS 1786 |
| Fe 550 | 550 N/mm² | 585 N/mm² | 10% | Moderate | IS 1786 |
| Fe 550D | 550 N/mm² | 600 N/mm² | 14.5% | High | IS 1786 |

### Recommended Grade for Indian Residential
- **Fe 500D** — Best choice for seismic zones (higher ductility)
- **Fe 500** — Standard choice for normal construction
- Avoid Fe 415 for structural work (older grade, lower strength)

### Available Diameters & Use
\`\`\`
6mm   - Stirrups/ties, distribution bars
8mm   - Stirrups, slab distribution
10mm  - Slab main bars, column ties
12mm  - Beam bars, column bars
16mm  - Main beam reinforcement
20mm  - Heavy beam and column bars
25mm  - Foundation, heavy columns
32mm  - Industrial/heavy structures
\`\`\`

### How to Check Quality at Site
\`\`\`
1. Check mill test certificate (MTC)
2. Measure diameter with Vernier calliper
3. Check for blue-grey colour & ribs pattern
4. Bend test: should not crack at 180° bend
5. Look for BIS mark (IS 1786) on bar
\`\`\`

**Reference:** IS 1786:2008, IS 13920:1993

**Practical Tip:** Always buy from reputed manufacturers (TATA Tiscon, SAIL, JSW, Shyam Steel). Insist on Test Certificates with each consignment.`,
  },
  {
    keywords: ["curing", "water", "cure", "period", "days"],
    response: `## Concrete Curing — Complete Guide

**Why Curing is Critical:**
Curing ensures the cement hydration process completes properly, achieving full design strength.

### Curing Duration (IS 456:2000 Clause 13.5)
| Cement Type | Min. Curing Period | Ideal Period |
|-------------|-------------------|-------------|
| OPC (33, 43, 53 grade) | **7 days** | 14–28 days |
| PPC (Portland Pozzolana) | **10 days** | 21–28 days |
| PSC (Slag cement) | **10 days** | 21–28 days |
| Hot dry weather (>40°C) | Add 50% more | — |

### Strength Development at Various Ages
\`\`\`
Age (days)  |  % of 28-day strength
----------- | ----------------------
1 day       |  ~16%
3 days      |  ~40%
7 days      |  ~65%
14 days     |  ~85%
28 days     |  100% (design strength)
90 days     |  ~115%
\`\`\`

### Curing Methods
| Method | Best For | Notes |
|--------|----------|-------|
| Ponding | Slabs, flat surfaces | Most effective |
| Wet gunny bags | Columns, walls, beams | Cover and keep wet |
| Water spraying | Vertical surfaces | Every 2-4 hours |
| Curing compound | Large areas, fast work | Apply immediately after finishing |
| White-washing | Slabs (reflects heat) | Chennai/hot weather |

### Common Curing Mistakes to Avoid
\`\`\`
✗ Starting curing after 12+ hours (too late)
✗ Stopping curing after just 3 days
✗ Using saline/salty water for curing
✗ Not curing during weekends/holidays
✗ Black polythene sheets (absorb heat)
\`\`\`

**Practical Tip:** In Chennai's hot climate, start curing within 2–3 hours of concrete placement for slabs. Use white polythene sheets to reflect heat and reduce water evaporation.`,
  },
  {
    keywords: ["cover", "clear cover", "protection", "exposure", "durability"],
    response: `## Concrete Cover Requirements (IS 456:2000)

**Clear Cover = Distance from outermost reinforcement surface to concrete face**

### Cover Requirements by Exposure (IS 456 Table 16)
| Exposure Condition | Slabs | Beams | Columns | Footings |
|-------------------|-------|-------|---------|---------|
| Mild (sheltered interiors) | 20 mm | 25 mm | 40 mm | 50 mm |
| Moderate (external exposure) | 30 mm | 30 mm | 40 mm | 50 mm |
| Severe (near sea, aggressive) | 45 mm | 45 mm | 50 mm | 75 mm |
| Very severe (industrial) | 50 mm | 50 mm | 50 mm | 75 mm |

### Chennai Coastal Zone Note
- Buildings within 1 km of sea: **Severe exposure** → 45 mm cover
- Buildings within 5 km of sea: **Moderate exposure** → 30 mm cover
- High humidity industrial areas: **Severe** → 45 mm cover

### Why Cover Matters
1. **Corrosion protection:** Prevents carbonation from reaching steel
2. **Fire resistance:** Insulates steel from temperature
3. **Bond:** Adequate cover required for bar-concrete bond

### Cover Spacers
\`\`\`
Use plastic cover spacers/chairs:
✓ PVC chairs for slabs (20-25mm)
✓ Concrete cover blocks for beams
✓ Star spacers for columns
Never use broken tiles/stone pieces!
\`\`\`

**Reference:** IS 456:2000 Clause 26.4.1

**Practical Tip:** Check cover using a profometer/rebar locator after concrete casting. Inadequate cover is the #1 cause of premature concrete deterioration in coastal Tamil Nadu.`,
  },
  {
    keywords: ["foundation", "type", "shallow", "deep", "pile"],
    response: `## Foundation Types — Complete Overview

**Choosing the Right Foundation for Indian Residential Buildings:**

### Shallow Foundations
| Type | When to Use | Depth | Best For |
|------|-------------|-------|----------|
| Isolated footing | Good soil, single columns | 1.0–1.5 m | Most G+1/G+2 |
| Strip footing | Load-bearing walls, good soil | 0.9–1.2 m | Row houses |
| Combined footing | Close column spacing | 1.0–1.5 m | Corner columns |
| Raft/Mat | Weak soil, heavy load | 0.6–1.0 m | Soft clay soil |

### Deep Foundations
| Type | When to Use | Depth | Best For |
|------|-------------|-------|----------|
| Bored cast-in-situ pile | Soft soil, G+3+ | 5–15 m | Urban areas |
| Precast driven pile | Sandy loose soil | 5–12 m | Coastal areas |
| Micro pile | Restricted access | 10–25 m | Renovation |
| Well foundation | Bridge piers, deep water | 10–30 m | Bridges |

### Decision Flowchart for Residential
\`\`\`
SBC > 100 kN/m² AND G+0 or G+1?
    → Isolated footing

SBC 50–100 kN/m² AND G+1 or G+2?
    → Strip or combined footing

SBC < 50 kN/m² OR filled ground?
    → Raft foundation or piles

G+4 and above, any soil?
    → Site investigation + pile foundation
\`\`\`

**Reference:** IS 1904:1986, IS 2950:1981 (Raft), IS 2911 (Piles)

**Practical Tip:** ALWAYS do a soil investigation (bore log) before deciding foundation type, especially in Chennai where soil conditions vary significantly between zones (Marina, Anna Nagar, Tambaram, Pallavaram all differ).`,
  },
];

// ─── Mistake Correction Responses ────────────────────────────────────────────
const mistakeCorrectionResponses: Array<{
  keywords: string[];
  response: string;
}> = [
  {
    keywords: ["wrong", "mistake", "error", "correct", "check", "verify"],
    response: `## Common Civil Engineering Calculation Mistakes

**Let me help you identify and correct common errors:**

### Unit Conversion Mistakes
\`\`\`
WRONG: "Column load = 50 ton" → used directly in formula
RIGHT: Convert first → 50 ton = 50 × 9.81 = 490.5 kN
       OR: 50 ton × 9.81 kN/ton = 490.5 kN

WRONG: Slab area in sqft used in SI formula
RIGHT: Convert sqft → m²: 1000 sqft ÷ 10.764 = 92.9 m²

WRONG: Mixing kg and kN in same formula
RIGHT: 1 kN = 101.97 kg force ≈ 100 kg force
\`\`\`

### Beam Depth Calculation Mistake
\`\`\`
WRONG: Beam depth = Span × 12 (treating 12 as multiplier)
RIGHT: Beam depth = Span ÷ 12 (treating 12 as divisor)

Example: 4m span beam
WRONG: 4000 × 12 = 48,000 mm ❌ 
RIGHT: 4000 ÷ 12 = 333 mm ≈ 350 mm ✓
\`\`\`

### Slab Thickness Mistake
\`\`\`
WRONG: Slab thickness = 3.5m ÷ 3 = 1167mm ❌
RIGHT: One-way slab = span ÷ 30 = 3500 ÷ 30 = 117mm → use 125mm ✓
       Two-way slab = short span ÷ 35 = 3500 ÷ 35 = 100mm → use 125mm ✓
\`\`\`

### Load Calculation Mistake
\`\`\`
WRONG: Self-weight of slab = 125mm = 0.125 kg (forgot density)
RIGHT: Self-weight = thickness × unit weight of concrete
       = 0.125 m × 25 kN/m³ = 3.125 kN/m²

Unit weight of RCC concrete = 25 kN/m³ (2500 kg/m³)
Unit weight of plain concrete = 24 kN/m³
\`\`\`

**Share your calculation and I'll identify the specific error!**`,
  },
];

// ─── Image Analysis Responses ─────────────────────────────────────────────────
const imageAnalysisResponses = [
  `## Floor Plan Analysis — Civil Engineering Review

**Observations from the uploaded floor plan:**

### Room Assessment
- **Master Bedroom:** Appears to be approximately 12–14 m² — meets NBC 2016 minimum requirement
- **Living/Dining:** Adequate size for the apparent plot dimensions; good proportions
- **Kitchen:** Check if minimum 5.5 m² is maintained per TNCDBR requirements

### Circulation Analysis
- **Corridor width:** Appears to be 900–1050 mm — adequate per IS standards
- **Door swing clearance:** Check that bedroom doors have minimum 900 mm swing clearance
- **Staircase:** If visible, verify 1050 mm minimum width

### Ventilation Check
- Identify windows on each room — cross-ventilation feasible if windows on two walls
- Estimate window area vs floor area ratio (target: minimum 10%)

### Suggested Improvements
1. **Pooja room placement:** Should ideally face East or North-East
2. **Kitchen orientation:** Avoid West-facing to reduce heat gain
3. **Master bedroom:** Should ideally face East for morning light
4. **Utility/service area:** Should connect to kitchen directly

### IS Code References
- Room dimensions: NBC 2016 Part 3, TNCDBR 2019
- Ventilation: IS 3362, NBC 2016

*For detailed analysis, please share the plan with dimensions marked.*`,

  `## Site Photo Analysis — Civil Engineering Assessment

**Field Observations from the uploaded site photo:**

### Construction Activity Identified
- RCC structural work appears to be in progress
- Formwork/shuttering visible — check for adequate propping

### Safety Observations
**Immediate Attention Points:**
1. ⚠️ Ensure all workers are wearing helmets and safety shoes
2. ⚠️ Scaffold guardrails required at heights above 1.8 m
3. ⚠️ Electrical connections must be through ELCB (30mA)

### Quality Checklist for RCC Work
\`\`\`
✓ Cover spacers in position before concreting
✓ Reinforcement laps as per drawing
✓ No rust on bars (light rust acceptable, but no flaking)
✓ Formwork props at max 1.2 m spacing
✓ Form oil applied to all formwork surfaces
✓ Vibrator available and working
✓ Water-cement ratio controlled (no extra water)
\`\`\`

### Workmanship Points
- Check bar spacing against structural drawing
- Verify column steel alignment with plumb bob
- Ensure adequate concrete cover at all sides

### Documentation Needed
1. Site inspection register (daily)
2. Concrete pour register (date, time, quantity, grade)
3. Cube test samples (3 cubes per 5 m³ pour)

*Share more site photos for specific technical observations.*`,
];

// ─── Default/Fallback Responses ───────────────────────────────────────────────
const defaultResponses: Record<AppMode, string> = {
  "building-planning": `## Building Planning Assistant

I can help you with Indian residential building planning! Here are the topics I can assist with:

- **Room sizes** — Standard dimensions per IS/NBC for all room types
- **Area statements** — Complete floor-wise area breakdowns
- **Staircase design** — Riser, tread, width, headroom calculations
- **Ventilation rules** — Window area requirements per NBC 2016
- **Door & window schedule** — Standard sizes for all openings
- **Functional zoning** — Private, semi-private, public zone planning

**Try asking:**
- "What are standard bedroom sizes in India?"
- "How to design a staircase for G+1?"
- "What is the minimum window area for ventilation?"

Or use the quick action buttons below to explore common queries!`,

  "structural-concept": `## Structural Concept Assistant

I provide preliminary structural guidance based on Indian codes. Here's what I can help with:

- **Column sizing** — Typical sizes for G+0 to G+3 buildings
- **Beam depth** — Span-based preliminary sizing
- **Slab thickness** — One-way and two-way slab sizing rules
- **Foundation selection** — Soil condition-based footing type
- **Code references** — IS 456, IS 875, IS 1893, IS 13920

**Try asking:**
- "What column size for G+2 building?"
- "How to calculate beam depth for 4.5m span?"
- "Which foundation for soft soil?"

⚠️ All structural outputs are for educational and preliminary design only.${DISCLAIMER}`,

  "autocad-assistant": `## AutoCAD Drawing Assistant

I can guide you through AutoCAD commands for civil engineering drawings:

- **Layer setup** — Professional layer naming convention
- **Column grid** — Step-by-step grid drawing commands
- **Wall drawing** — MLINE and OFFSET methods
- **AutoCAD shortcuts** — Essential keyboard shortcuts
- **Script files** — Automate repetitive tasks

**Try asking:**
- "How to set up layers for a floor plan?"
- "Commands to draw a column grid"
- "What are the most useful AutoCAD shortcuts?"

I provide exact commands you can type directly into AutoCAD!`,

  "revit-bim": `## Revit BIM Workflow Guide

I can help you model Indian residential buildings in Autodesk Revit:

- **Level setup** — Floor-to-floor heights and level naming
- **Grid setup** — Column grid creation in Revit
- **Wall modeling** — Creating wall types with Indian standard thicknesses
- **Schedule generation** — Automated BOQ and area statements

**Try asking:**
- "How to set up levels for G+2 building in Revit?"
- "Steps to draw column grid in Revit"
- "How to generate room area schedule?"

Step-by-step Revit workflow guidance!`,

  "cost-estimation": `## Cost Estimation Assistant

I provide approximate construction cost estimates using Chennai market rates:

- **Overall estimates** — ₹/sqft rates by grade (Economy to Luxury)
- **Concrete quantities** — Volume calculations for all structural elements
- **Steel quantities** — Reinforcement estimates in MT
- **Brickwork** — Area and quantity calculations
- **Chennai rates** — Updated 2024 material and labour costs

**Try asking:**
- "Estimate cost for G+1 house"
- "How much steel for 1800 sqft house?"
- "What is the concrete quantity for G+1?"

Approximate quantities with current Chennai market rates!`,

  "image-analysis": `## Image Analysis Mode

Upload a floor plan or site photo, and I'll provide a civil engineering analysis.

### For Floor Plans, I will:
- Identify and assess room sizes
- Check ventilation adequacy
- Review circulation and access
- Suggest functional improvements
- Flag NBC/TNCDBR compliance issues

### For Site Photos, I will:
- Identify the construction activity
- Provide safety observations
- Give quality control checklist
- Suggest documentation requirements

**Upload an image using the button below**, or describe your floor plan/site and I'll provide a textual analysis!`,

  "general-qa": `## Civil Engineering Q&A

Ask me anything about civil engineering! Topics I cover:

- **Concrete technology** — Mix design, grades, curing, testing
- **Steel & reinforcement** — TMT grades, properties, detailing
- **Foundation types** — Shallow, deep, selection criteria
- **IS codes** — IS 456, IS 875, IS 1893, IS 13920, NBC 2016
- **Construction methods** — Formwork, shuttering, concreting
- **Materials** — Cement types, aggregate, admixtures

**Popular questions:**
- "What is M20 concrete mix?"
- "Difference between Fe 500 and Fe 500D steel?"
- "How many days to cure concrete?"
- "What is clear cover in RCC?"`,

  "mistake-correction": `## Mistake Correction Mode

Share a civil engineering calculation, concept, or drawing question, and I'll review it for errors.

**Common mistakes I correct:**
- Unit conversion errors (kg ↔ kN, ft ↔ m, sqft ↔ m²)
- Beam depth formula errors (÷ vs ×)
- Slab thickness calculation mistakes
- Load calculation unit errors
- IS code reference mistakes
- Material quantity estimation errors

**How to use:**
1. Share your calculation or concept
2. I'll identify the error
3. Show the correct method with example

**Example:** "I calculated beam depth = 4m × 12 = 48m. Is this correct?"`,
};

// ─── Main Response Generator ──────────────────────────────────────────────────
export function generateResponse(
  mode: AppMode,
  userMessage: string,
  isImageUpload = false,
): string {
  const lower = userMessage.toLowerCase();

  if (isImageUpload) {
    const idx = Math.floor(Math.random() * imageAnalysisResponses.length);
    return imageAnalysisResponses[idx];
  }

  // Greeting/hello handling
  if (
    matchesKeywords(lower, [
      "hello",
      "hi",
      "help",
      "start",
      "begin",
      "namaste",
      "vanakkam",
    ])
  ) {
    return defaultResponses[mode];
  }

  // Mode-specific response matching
  switch (mode) {
    case "building-planning": {
      for (const item of buildingPlanningResponses) {
        if (matchesKeywords(lower, item.keywords)) return item.response;
      }
      break;
    }
    case "structural-concept": {
      for (const item of structuralResponses) {
        if (matchesKeywords(lower, item.keywords)) return item.response;
      }
      break;
    }
    case "autocad-assistant": {
      for (const item of autocadResponses) {
        if (matchesKeywords(lower, item.keywords)) return item.response;
      }
      break;
    }
    case "revit-bim": {
      for (const item of revitResponses) {
        if (matchesKeywords(lower, item.keywords)) return item.response;
      }
      break;
    }
    case "cost-estimation": {
      for (const item of costEstimationResponses) {
        if (matchesKeywords(lower, item.keywords)) return item.response;
      }
      break;
    }
    case "general-qa": {
      for (const item of generalQAResponses) {
        if (matchesKeywords(lower, item.keywords)) return item.response;
      }
      break;
    }
    case "mistake-correction": {
      for (const item of mistakeCorrectionResponses) {
        if (matchesKeywords(lower, item.keywords)) return item.response;
      }
      // Try to identify common mistakes in the input
      if (lower.includes("beam") && lower.includes("×")) {
        return `## Correcting Beam Depth Calculation

I spotted a potential error! Let me check:

**If you wrote:** Beam depth = Span × 12 (multiplication)

**This is WRONG ❌**

**Correct method:** Beam depth = Span **÷** 12 (division)

### Why?
The rule states: beam depth ≈ span/12 to span/15
- This means divide, not multiply!
- For a 4m span: 4000 ÷ 12 = **333 mm** (use 350mm)
- For a 4m span: 4000 × 12 = 48,000 mm ❌ (obviously wrong!)

### Memory Tip
Think of it as: "The beam fits INTO the span 12 times"
Depth = span ÷ 12 → Depth is smaller than span ✓

**Reference:** IS 456:2000 Clause 23.2.1`;
      }
      break;
    }
    case "image-analysis": {
      return imageAnalysisResponses[0];
    }
  }

  // Cross-mode keyword matching (common questions across modes)
  for (const item of generalQAResponses) {
    if (matchesKeywords(lower, item.keywords)) return item.response;
  }

  // Language-specific responses
  if (
    lower.includes("tamil") ||
    lower.includes("தமிழ்") ||
    lower.includes("enna")
  ) {
    return `## நலம் வருக! (Welcome in Tamil Mode)

நான் Ranjan Design — உங்கள் Civil Engineering உதவியாளர்.

**நீங்கள் கேட்கலாம்:**
- Building planning பற்றி (room sizes, area statement)
- Structural concept பற்றி (column, beam, slab sizes)
- Cost estimation பற்றி (Chennai rates)
- AutoCAD / Revit workflow பற்றி

**Example questions:**
- "Column size for G+2 building என்ன?"
- "M20 concrete mix ratio என்ன?"
- "Slab thickness எப்படி calculate பண்றது?"

Type your question in English, Tamil, or Tanglish — I understand all three! 🏗️`;
  }

  // Default response for the current mode
  return `${defaultResponses[mode]}\n\n*Please ask a specific question about the topic above, or use the quick action buttons below.*`;
}

export const quickActionLabels: Record<AppMode, string[]> = {
  "building-planning": [
    "Room sizes",
    "Staircase design",
    "Ventilation rules",
    "Area statement",
  ],
  "structural-concept": [
    "Column sizing",
    "Beam depth",
    "Slab thickness",
    "Footing type",
  ],
  "cost-estimation": [
    "Estimate G+1 house",
    "Steel quantity",
    "Concrete volume",
    "Brick quantity",
  ],
  "autocad-assistant": [
    "Layer setup",
    "Draw column grid",
    "Wall lines",
    "AutoCAD shortcuts",
  ],
  "revit-bim": [
    "Level setup",
    "Grid setup",
    "Wall modeling",
    "Generate schedule",
  ],
  "image-analysis": [
    "Floor plan analysis",
    "Site photo review",
    "Quality checklist",
    "Safety observations",
  ],
  "general-qa": [
    "What is M20 concrete?",
    "TMT steel grades",
    "Curing period",
    "Cover requirements",
  ],
  "mistake-correction": [
    "Beam depth formula",
    "Unit conversions",
    "Load calculation",
    "Slab thickness",
  ],
};

export const modeNames: Record<AppMode, string> = {
  "building-planning": "Building Planning",
  "structural-concept": "Structural Concept",
  "autocad-assistant": "AutoCAD Assistant",
  "revit-bim": "Revit BIM",
  "cost-estimation": "Cost Estimation",
  "image-analysis": "Image Analysis",
  "general-qa": "General Q&A",
  "mistake-correction": "Mistake Correction",
};
