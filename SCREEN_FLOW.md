# J-L-A-R Fleet Management Platform
## Complete Screen Flow & User Journey

---

## System Architecture Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                         J-L-A-R Platform                         │
│                      (Single-Page Application)                   │
└─────────────────────────────────────────────────────────────────┘
                                  │
                    ┌─────────────┴─────────────┐
                    │                           │
              ┌─────▼─────┐            ┌───────▼──────┐
              │   Owner   │            │   Driver     │
              │Dashboard  │            │ Assignment   │
              └───────────┘            └──────────────┘
```

---

## Flow 1: Authentication Flow

```
                         ┌──────────────────┐
                         │  Load Application │
                         └────────┬─────────┘
                                  │
                         ┌────────▼─────────┐
                         │  Auth Screen?    │
                         │  (No login state)│
                         └────────┬─────────┘
                                  │
                    ┌─────────────┴─────────────┐
                    │                           │
              ┌─────▼─────┐            ┌───────▼──────┐
              │   Click   │            │    Click     │
              │"Manager"  │            │  "Driver"    │
              └─────┬─────┘            └───────┬──────┘
                    │                           │
              ┌─────▼──────────┐         ┌─────▼──────────┐
              │ setUserRole()  │         │ setUserRole()  │
              │ = 'OWNER'      │         │ = 'DRIVER'     │
              │ setAuthState() │         │ setAuthState() │
              │ = 'APP'        │         │ = 'APP'        │
              └─────┬──────────┘         └─────┬──────────┘
                    │                           │
              ┌─────▼──────────┐         ┌─────▼──────────┐
              │ Owner Dashboard│         │ Driver Vehicle │
              │ View           │         │ Details View   │
              └────────────────┘         └────────────────┘
```

**Screens in Auth Flow:**
- **Auth Screen**: Logo, title, two login buttons
  - [IMAGE: Blue gradient background, white cards with icons]

---

## Flow 2: Owner Main Navigation

```
┌───────────────────────────────────────────────────────────────┐
│                     OWNER MAIN APP                             │
│         (Bottom Navigation Bar - Always Visible)               │
├─────────┬──────────────┬──────────┬──────────┬─────────────────┤
│         │              │          │          │                 │
│Dashboard│  Vehicles    │ Drivers  │ Reports  │    Settings     │
│ (Home)  │  (List/View) │(Mgmt/View│ (Charts) │  (Profile/etc)  │
│         │              │          │          │                 │
└─────────┴──────────────┴──────────┴──────────┴─────────────────┘
```

---

## Screen 1: Owner Dashboard (Main/Home)

```
┌─────────────────────────────────────────────────────────────┐
│ Header: "DASHBOARD"                    [Bell] [Settings]    │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│ [Fleet Health Gauge]                                        │
│ • 81% Active, 4 Maintenance, 2 Inactive                     │
│                                                              │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│ Quick Stats (2x2 Grid):                                     │
│ ┌──────────────────┐  ┌──────────────────┐                 │
│ │ [Truck Icon]     │  │ [Excavator Icon] │                 │
│ │ Trucks: 12       │  │ Excavators: 8    │                 │
│ └──────────────────┘  └──────────────────┘                 │
│ ┌──────────────────┐  ┌──────────────────┐                 │
│ │ [Loader Icon]    │  │ [Bulldozer Icon] │                 │
│ │ Loaders: 6       │  │ Bulldozers: 5    │                 │
│ └──────────────────┘  └──────────────────┘                 │
│                                                              │
├─────────────────────────────────────────────────────────────┤
│ Advertisement Space                                          │
│ [Dashed border box - "Your ads here"]                       │
│                                                              │
├─────────────────────────────────────────────────────────────┤
│ Critical Alerts:                                             │
│ [V402] Oil pressure low...                         [>]      │
│ [V404] Inspection due in 5 days...                 [>]      │
│ [V401] Pre-trip checklist pending...               [>]      │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

**Actions:**
- Click gauge/metric → Drill down (optional detail modal)
- Click "Trucks" card → Navigate to Vehicles, filter: "Trucks"
- Click alert → Navigate to Vehicle Details for that vehicle
- Click bottom nav → Switch to other tabs

**Interactions:**
- Real-time gauge animation
- Hover effects on cards
- Clickable alert items

[IMAGE: Screenshot of actual dashboard from app]

---

## Screen 2: Vehicles List

```
┌─────────────────────────────────────────────────────────────┐
│ Header: "VEHICLES"                     [Bell] [Settings]    │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│ [Search box] Search vehicles...                             │
│                                                              │
│ [All] [Active] [Maintenance] [Inactive]  (Filter tabs)     │
│                                                              │
├─────────────────────────────────────────────────────────────┤
│ Vehicle List (Scrollable):                                  │
│                                                              │
│ ┌──────────────────────────────────────────────────────┐   │
│ │ [Icon] V401 - CAT 320 GC                    [Active] │   │
│ │        Driver: Jane Doe                              │   │
│ └──────────────────────────────────────────────────────┘   │
│                                                              │
│ ┌──────────────────────────────────────────────────────┐   │
│ │ [Icon] V402 - Fuso Heavy Duty            [Maintain.] │   │
│ │        Driver: Alex Garcia                           │   │
│ └──────────────────────────────────────────────────────┘   │
│                                                              │
│ ┌──────────────────────────────────────────────────────┐   │
│ │ [Icon] V403 - Komatsu D51PX                 [Active] │   │
│ │        Driver: Mark Zussman                          │   │
│ └──────────────────────────────────────────────────────┘   │
│                                                              │
│ ┌──────────────────────────────────────────────────────┐   │
│ │ [Icon] V404 - JCB 430                     [Inactive] │   │
│ │        Driver: Unassigned                            │   │
│ └──────────────────────────────────────────────────────┘   │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

**Actions:**
- Type in search → Filter vehicles by ID/model/driver name
- Click filter tab → Filter by status
- Click vehicle card → Navigate to Vehicle Details

**Interactions:**
- Sticky search/filter bar (stays visible while scrolling)
- Smooth list transitions
- Status-colored badges

[IMAGE: Screenshot of vehicles list from app]

---

## Screen 3: Vehicle Details

```
┌─────────────────────────────────────────────────────────────┐
│ [<] (Back to List)                                          │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│           Hero Card:                                        │
│           ┌──────────────────────────────────────┐          │
│           │      [Excavator Icon]                │          │
│           │      V401                            │          │
│           │      CAT 320 GC                      │          │
│           │                                      │          │
│           │ Health: 95%  │ Fuel: 75%  │ Mil: 12k │          │
│           └──────────────────────────────────────┘          │
│                                                              │
├─────────────────────────────────────────────────────────────┤
│ Operational Info:                                            │
│ [User] Driver: Jane Doe                                    │
│ [Map]  Location: Downtown Site A                           │
│ [Tool] Last Service: 2024-10-12                            │
│                                                              │
├─────────────────────────────────────────────────────────────┤
│ Mechanic Assistant:                                          │
│ [Text input] Describe issues: _______________              │
│ [Diagnose Button]                                           │
│ AI Response: "Possible loose engine mount..."              │
│                                                              │
├─────────────────────────────────────────────────────────────┤
│ Actions:                                                     │
│ [Start Trip Checklist]  [Report Fault]                     │
│ [History]               [Immobilize] (owner-only)          │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

**Actions:**
- Click [History] → Navigate to Trip History subview
- Type symptom + Diagnose → Call AI service, show diagnosis
- Click buttons → Mock alert/confirmation (future: actual actions)
- Click [<] Back → Return to Vehicles List

**Interactions:**
- Smooth accordion sections
- AI loading state animation
- Auto-fill diagnosis results

[IMAGE: Screenshot of vehicle details from app]

---

## Screen 3.1: Trip History (Sub-view)

```
┌─────────────────────────────────────────────────────────────┐
│ [<] Back to Vehicle                                         │
├─────────────────────────────────────────────────────────────┤
│ Trip History                                                 │
│                                                              │
│ ┌──────────────────────────────────────────────────────┐   │
│ │ June 14, 2024                          [Completed]   │   │
│ │ [Clock] 2h 30m    [Map] 45.2 km                      │   │
│ └──────────────────────────────────────────────────────┘   │
│                                                              │
│ ┌──────────────────────────────────────────────────────┐   │
│ │ June 14, 2024                          [Completed]   │   │
│ │ [Clock] 1h 45m    [Map] 32.1 km                      │   │
│ └──────────────────────────────────────────────────────┘   │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

[IMAGE: Screenshot of trip history]

---

## Screen 4: Driver Management

```
┌─────────────────────────────────────────────────────────────┐
│ Header: "DRIVERS"                      [Bell] [Settings]    │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│ Team Summary Card:                                           │
│ ┌──────────────────────────────────────────────────────┐   │
│ │ Active Drivers: 3                                    │   │
│ │ [Invite Driver Button]                               │   │
│ └──────────────────────────────────────────────────────┘   │
│                                                              │
├─────────────────────────────────────────────────────────────┤
│ Driver Team:                                                │
│                                                              │
│ ┌──────────────────────────────────────────────────────┐   │
│ │ [JD] Jane Doe                              [Active]  │   │
│ │      D001 • 142 trips • Score: 98/100               │   │
│ └──────────────────────────────────────────────────────┘   │
│                                                              │
│ ┌──────────────────────────────────────────────────────┐   │
│ │ [AG] Alex Garcia                           [Active]  │   │
│ │      D002 • 98 trips • Score: 92/100                │   │
│ └──────────────────────────────────────────────────────┘   │
│                                                              │
│ ┌──────────────────────────────────────────────────────┐   │
│ │ [MZ] Mark Zussman                          [Active]  │   │
│ │      D003 • 167 trips • Score: 96/100               │   │
│ └──────────────────────────────────────────────────────┘   │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

**Actions:**
- Click driver card → Navigate to Driver Details

[IMAGE: Screenshot of driver management]

---

## Screen 5: Driver Details

```
┌─────────────────────────────────────────────────────────────┐
│ [<] Back to Drivers                                         │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│           ┌──────────────────────────────────────┐          │
│           │          [JD Avatar]                 │          │
│           │          Jane Doe                    │          │
│           │          D001                        │          │
│           │          [Active Badge]              │          │
│           └──────────────────────────────────────┘          │
│                                                              │
├─────────────────────────────────────────────────────────────┤
│ Contact Information:                                         │
│ [Mail] Email: jane.doe@jlar.com                            │
│ [Phone] Phone: +1 (555) 123-4567                           │
│                                                              │
├─────────────────────────────────────────────────────────────┤
│ Performance:                                                 │
│ Safety Score: 98/100                                       │
│ Trips Completed: 142                                       │
│                                                              │
├─────────────────────────────────────────────────────────────┤
│ Assigned Vehicle:                                            │
│ [Icon] V401 - CAT 320 GC  [Active]                         │
│                                                              │
├─────────────────────────────────────────────────────────────┤
│ [View Driving History]                                      │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

**Actions:**
- Click [View Driving History] → Show trip history
- Click [<] Back → Return to Driver Management

[IMAGE: Screenshot of driver details]

---

## Screen 6: Reports

```
┌─────────────────────────────────────────────────────────────┐
│ Header: "REPORTS"                      [Bell] [Settings]    │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│ Weekly Efficiency Chart:                                    │
│ ┌────────────────────────────────────────────────────────┐ │
│ │ 100%│                                                 │ │
│ │  80%│  ┌─┐      ┌─┐  ┌─┐              ┌─┐           │ │
│ │  60%│  │ │  ┌──┐│ │  │ │  ┌──┐  ┌──┐ │ │           │ │
│ │  40%│  │ │  │  ││ │  │ │  │  │  │  │ │ │           │ │
│ │  20%│  │ │  │  ││ │  │ │  │  │  │  │ │ │           │ │
│ │   0%└──┴─┴──┴──┴┴─┴──┴─┴──┴──┴──┴──┴─┴─┴──────────── │ │
│ │     Mon Tue Wed Thu Fri Sat Sun                       │ │
│ └────────────────────────────────────────────────────────┘ │
│                                                              │
├─────────────────────────────────────────────────────────────┤
│ Metrics:                                                     │
│ ┌──────────────────────┐  ┌──────────────────────┐         │
│ │ Total Fuel Used      │  │ Total Distance       │         │
│ │ 2,450 L              │  │ 1,240 km             │         │
│ │ This week            │  │ This week            │         │
│ └──────────────────────┘  └──────────────────────┘         │
│                                                              │
├─────────────────────────────────────────────────────────────┤
│ Fleet Metrics:                                               │
│ Average Health: 85%                                         │
│ Maintenance Pending: 3 vehicles                             │
│ Utilization Rate: 78%                                       │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

**Actions:**
- Future: Click chart sections for breakdown
- Future: Export report button

[IMAGE: Screenshot of reports view]

---

## Screen 7: Settings

```
┌─────────────────────────────────────────────────────────────┐
│ Header: "SETTINGS"                     [Bell] [Settings]    │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│ Profile Card:                                                │
│ ┌──────────────────────────────────────────────────────┐   │
│ │ [JD]      John Doe                                   │   │
│ │           Fleet Manager                             │   │
│ │ [Edit Profile Button]                                │   │
│ └──────────────────────────────────────────────────────┘   │
│                                                              │
├─────────────────────────────────────────────────────────────┤
│ Preferences:                                                 │
│ Units:        [Metric ▼]                                   │
│ Language:     [English ▼]                                  │
│ Theme:        [Light ▼]                                    │
│                                                              │
├─────────────────────────────────────────────────────────────┤
│ [Logout - Red Button]                                      │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

**Actions:**
- Dropdowns: Change preference, update immediately
- Click [Edit Profile] → Show form modal
- Click [Logout] → Return to Auth Screen

[IMAGE: Screenshot of settings]

---

## Screen 8: Edit Profile (Modal/Sub-view)

```
┌─────────────────────────────────────────────────────────────┐
│ [<] Back | Change Password                                 │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│ [Upload Avatar] (Dashed border)                             │
│                                                              │
│ [Full Name] ___________                                    │
│ [Email Address] ___________                                │
│ [Phone Number] ___________                                 │
│ [Company Name] ___________                                 │
│ [Employee ID] ___________                                  │
│                                                              │
│ [Save Changes - Blue Button]                               │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

[IMAGE: Screenshot of edit profile modal]

---

## Screen 9: Change Password (Modal/Sub-view)

```
┌─────────────────────────────────────────────────────────────┐
│ [<] Back | Change Password                                 │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│ [Current Password] ___________          [Eye Icon]         │
│ [New Password] ___________              [Eye Icon]         │
│ [Confirm Password] ___________          [Eye Icon]         │
│                                                              │
│ [Update Password - Blue Button]                             │
│ [Cancel - Gray Button]                                      │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

[IMAGE: Screenshot of change password modal]

---

## Flow 3: Driver View (After Login as DRIVER)

```
┌─────────────────────────────────────────────────────────────┐
│ Header: "YOUR VEHICLE"     [Logout]                         │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│           [Assigned Vehicle Detail View]                   │
│           (Same as Owner's Vehicle Details)                │
│           But: No "Immobilize" button                       │
│           No access to other vehicles/drivers               │
│                                                              │
│ [Start Trip Checklist]  [Report Fault]                     │
│ [History]                                                   │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

**Key Differences from Owner:**
- No bottom navigation tabs
- Only see their assigned vehicle
- Auto-redirect on login
- Limited action buttons

[IMAGE: Screenshot of driver view]

---

## Navigation State Machine

```
┌─────────────────┐
│   AUTH STATE    │
│   authState     │
│   = 'AUTH'      │
│   Login Screen  │
└────────┬────────┘
         │ Login click (role selected)
         │
    ┌────▼──────────────────────────┐
    │   APP STATE                    │
    │   authState = 'APP'            │
    │   userRole = 'OWNER'/'DRIVER'  │
    │                                │
    │   ┌──────────────────────────┐ │
    │   │ Tab Navigation (Owner)   │ │  
    │   │ - Dashboard              │ │
    │   │ - Vehicles               │ │
    │   │ - Drivers                │ │
    │   │ - Reports                │ │
    │   │ - Settings               │ │
    │   └──────────────────────────┘ │
    │                                │
    │   ┌──────────────────────────┐ │
    │   │ Drill-down Paths (Both)  │ │
    │   │ - Vehicle Details        │ │
    │   │ - Driver Details         │ │
    │   │ - Trip History           │ │
    │   │ - Settings Modals        │ │
    │   └──────────────────────────┘ │
    │                                │
    └────┬──────────────────────────┘
         │ Logout button
         │
         └─► Back to AUTH STATE
```

---

## Component Interaction Map

```
                    ┌────────────────┐
                    │  FleetDashboard │ (Main App)
                    │ (State Manager) │
                    └────────┬────────┘
                             │
                    ┌────────▼────────┐
                    │  AuthState?     │
                    └────────┬────────┘
                             │
            ┌────────────────┼────────────────┐
            │                │                │
        ┌───▼────┐      ┌───▼────┐      ┌───▼────┐
        │  AUTH  │      │ OWNER  │      │ DRIVER │
        │ Screen │      │  APP   │      │  APP   │
        └────────┘      └───┬────┘      └───┬────┘
                            │              │
                    ┌───────▼──────────┐   │
                    │ Navigation Tabs  │   │
                    │ - Dashboard      │   │
                    │ - Vehicles       │   │
                    │ - Drivers        │   │
                    │ - Reports        │   │
                    │ - Settings       │   │
                    └───────┬──────────┘   │
                            │              │
                ┌───────────▼──────────────┴──────────┐
                │ Active Tab Content                    │
                ├───────────────────────────────────────┤
                │ - Dashboard Screen                   │
                │ - Vehicles List Screen               │
                │ - Vehicle Details Screen             │
                │ - Driver Management Screen           │
                │ - Driver Details Screen              │
                │ - Reports Screen                     │
                │ - Settings Screen                    │
                └───────────────────────────────────────┘
                            │
                ┌───────────▼──────────────┐
                │ Modal/Sub-views          │
                ├───────────────────────────┤
                │ - Trip History            │
                │ - Driving History         │
                │ - Edit Profile            │
                │ - Change Password         │
                │ - AI Mechanic Assistant   │
                └───────────────────────────┘
```

---

## Data Flow Diagram

```
┌──────────────┐
│ MOCK_DATA    │
│ (Static)     │
│ - vehicles[] │
│ - drivers[]  │
│ - alerts[]   │
└──────┬───────┘
       │
    ┌──▼─────────────────────────────┐
    │ Component State Hooks          │
    │ - useState(activeTab)           │
    │ - useState(activeVehicleId)     │
    │ - useState(activeDriverId)      │
    │ - useState(userRole)            │
    │ - useState(authState)           │
    └──┬─────────────────────────────┘
       │
    ┌──▼─────────────────────────────┐
    │ Component Props                │
    │ - onVehicleSelect()            │
    │ - onTabChange()                │
    │ - onLogin()                    │
    │ - onLogout()                   │
    │ - onBack()                     │
    └──┬─────────────────────────────┘
       │
    ┌──▼─────────────────────────────┐
    │ UI Rendering                   │
    │ - Conditional components       │
    │ - Screen navigation            │
    │ - Real-time metrics update     │
    └────────────────────────────────┘
```

---

## Critical User Paths

### Path 1: Owner Reviews Fleet Health
```
Auth Screen → Login (OWNER)
→ Dashboard (auto-load)
→ View Fleet Health Gauge (81% active)
→ See Quick Stats (12 Trucks, 8 Excavators, 6 Loaders, 5 Bulldozers)
→ See Critical Alerts (V402, V404, V401)
```

**Time to Action**: ~3 seconds after login

### Path 2: Owner Investigates Problem Vehicle
```
Dashboard
→ Click Alert (V402)
→ Vehicle Details (V402)
→ View Health: 70%, Fuel: 45%
→ Use AI Mechanic: Describe symptom → Get diagnosis
→ Click [History] → See trip records
→ Click [Report Fault] → Flag for maintenance
```

**Time to Action**: ~45 seconds

### Path 3: Owner Manages Drivers
```
Dashboard → Click nav [Drivers]
→ Driver Management (see team summary, 3 active)
→ Click driver (Jane Doe)
→ Driver Details: Contact, Performance, Assigned Vehicle
→ Click [View Driving History]
→ See trip records (142 trips, 98/100 safety score)
```

**Time to Action**: ~60 seconds

### Path 4: Driver Checks Assignment
```
Auth Screen → Login (DRIVER)
→ Auto-redirect to Vehicle Details (V401)
→ See vehicle info: Health, Fuel, Location, Service date
→ Click [History] → See recent trips
→ Click [Start Trip Checklist] → Begin work
```

**Time to Action**: ~2 seconds after login to first action

---

## Accessibility & Error Handling

### Error States:
- **Vehicle Not Found**: Display message + back button
- **No Trip History**: "No trip history available" placeholder
- **AI Diagnosis Failed**: Show error message + retry button
- **Network Error**: Retry mechanism (mock in demo)

### Accessibility:
- [✓] Color contrast ratios meet WCAG AA
- [✓] All buttons have keyboard focus states
- [✓] Form inputs have labels
- [✓] Icons have titles/alt text
- [✓] Semantic HTML structure
- [✓] Responsive mobile-first design

---

## Mobile Responsiveness Breakpoints

```
┌──────────────────────────────────────┐
│ Mobile (375px - 480px)               │
│ - Single column layout               │
│ - Stack vertical cards               │
│ - Bottom nav visible                 │
└──────────────────────────────────────┘

┌──────────────────────────────────────┐
│ Tablet (480px - 768px)               │
│ - 2-column grid for stats            │
│ - Wider cards                        │
│ - Optimized spacing                  │
└──────────────────────────────────────┘

┌──────────────────────────────────────┐
│ Desktop (768px+)                     │
│ - Max-width container (480px)        │
│ - Centered on screen                 │
│ - Full feature width                 │
└──────────────────────────────────────┘
```

---

## Performance Considerations

### Initial Load:
- **First Contentful Paint**: <2s
- **Time to Interactive**: <3s
- **Lighthouse Score Target**: 85+

### Runtime:
- **Route transitions**: Instant (React SPA)
- **Data filtering**: <50ms (client-side)
- **Search results**: Live as-you-type
- **Animation frame rate**: 60fps (smooth)

### Optimizations:
- Code splitting (Next.js dynamic imports)
- Image optimization (next/image)
- CSS optimization (Tailwind PurgeCSS)
- Bundle analysis & tree-shaking

---

## Future Enhancements (Not in MVP)

```
Phase 1 (Current):
- Basic dashboard, vehicle/driver management
- Alerts system
- AI mechanic assistant (mock)

Phase 2 (Next 6 months):
- Real-time GPS tracking
- Telematics integration
- Push notifications
- Mobile app (React Native)
- Export reports (PDF/CSV)

Phase 3 (6-12 months):
- Predictive maintenance ML
- Automated preventive alerts
- Driver coaching system
- Insurance integration
- Fuel cost optimization
- Equipment marketplace

Phase 4 (12+ months):
- Autonomous vehicle support
- Blockchain maintenance records
- Carbon footprint tracking
- Supply chain integration
- White-label SaaS offering
```

---

## Testing Scenarios

### Scenario 1: Owner Rapid Assessment
- Login → Dashboard loads in <1s
- All metrics visible immediately
- Can see all alerts without scrolling
- Can drill into vehicle details in 2 clicks

### Scenario 2: Problem Detection
- Alert appears for V402
- Owner clicks alert → Vehicle Details loads
- AI mechanic available immediately
- Owner can describe problem and get diagnosis

### Scenario 3: Driver Workflow
- Driver logs in → Auto-redirected to vehicle
- All critical vehicle info visible
- Can access trip history in 1 click
- Can start checklist with 1 button

### Scenario 4: Report Generation
- Owner navigates to Reports
- Charts render immediately
- Data reflects current week
- Can see fuel cost & distance metrics
- Future: Export button functional

---

## Summary Table

| Screen | Owner? | Driver? | Key Actions | Status |
|--------|--------|---------|-------------|--------|
| Auth | ✓ | ✓ | Login selection | ✓ Built |
| Dashboard | ✓ | ✗ | View fleet health, alerts | ✓ Built |
| Vehicles List | ✓ | ✗ | Search, filter, drill down | ✓ Built |
| Vehicle Details | ✓ | ✓ | View info, history, diagnose | ✓ Built |
| Trip History | ✓ | ✓ | View trip records | ✓ Built |
| Drivers | ✓ | ✗ | Manage team | ✓ Built |
| Driver Details | ✓ | ✗ | View profile, performance | ✓ Built |
| Reports | ✓ | ✗ | View charts, metrics | ✓ Built |
| Settings | ✓ | ✓ | Edit profile, logout | ✓ Built |
| Preview Tool | ✓ | ✓ | Switch roles (bottom-right) | ✓ Built |

---

**Total Screens**: 9 main + 4 sub-views = 13 unique interfaces
**Total Navigation Points**: 40+ interactive elements
**Estimated User Training Time**: 10-15 minutes
**Mobile Optimization**: Fully responsive (tested 375px-1920px)
