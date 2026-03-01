import { useState, useEffect, useRef } from "react";

/*
  ╔══════════════════════════════════════════════════╗
  ║  CAN GIO MANGROVE CONSERVATION SYSTEM            ║
  ║  Interactive Mobile App                          ║
  ║  Palette: Organic mangrove greens + earth tones  ║
  ║  Light eco-friendly theme                        ║
  ╚══════════════════════════════════════════════════╝
*/

// ─── DESIGN TOKENS ─────────────────────────────────
const T = {
  leaf: "#1A5632",
  canopy: "#22763F",
  sprout: "#34A853",
  mint: "#B8E6C8",
  foam: "#E3F5EA",
  paleGreen: "#F2FAF5",
  bark: "#5C3D2E",
  mud: "#8B7355",
  sand: "#C4A882",
  warmCream: "#FBF8F3",
  cream: "#F7F3ED",
  tidal: "#1B7A7D",
  shallow: "#5BB8BA",
  mist: "#C2E4E5",
  danger: "#D93025",
  dangerBg: "#FDF2F2",
  dangerBorder: "#FECACA",
  warning: "#E8A317",
  warningBg: "#FFFBEB",
  success: "#1E8E3E",
  info: "#1A73E8",
  black: "#1A2E1C",
  dark: "#2D4A30",
  gray600: "#4A6B4E",
  gray400: "#7D9B80",
  gray300: "#A3BFA6",
  gray200: "#D1E3D4",
  gray100: "#E8F0EA",
  white: "#FFFFFF",
  fontDisplay: "'Playfair Display', Georgia, serif",
  fontBody: "'Source Sans 3', 'Segoe UI', sans-serif",
  fontMono: "'IBM Plex Mono', monospace",
  shadow1: "0 1px 3px rgba(26,86,50,0.08), 0 1px 2px rgba(26,86,50,0.04)",
  shadow2: "0 4px 12px rgba(26,86,50,0.1), 0 2px 4px rgba(26,86,50,0.06)",
  shadow3: "0 12px 32px rgba(26,86,50,0.12), 0 4px 8px rgba(26,86,50,0.06)",
  radius: 16,
};

// ─── MODULE DATA ───────────────────────────────────
const MODULES = [
  {
    code: "F",
    name: "Forest & Ecology",
    short: "Forest",
    color: T.leaf,
    accent: T.sprout,
    lightBg: T.foam,
    icon: "tree",
    useCases: [
      {
        id: "F-01",
        title: "Land Cover Map",
        desc: "Sentinel-2/Landsat classification via U-Net/XGBoost. Outputs cover layer + area stats by sub-zone + confusion matrix + ground truth dataset.",
        status: "live",
        priority: "high",
        data: [
          "Sentinel-2/Landsat/HLS (10-30m)",
          "Cloud mask + NDVI/NDMI bands",
          "200+ ground truth points/cycle",
        ],
        methods: [
          "U-Net semantic segmentation",
          "XGBoost ensemble classifier",
          "Cloud/shadow masking pipeline",
        ],
        outputs: [
          "Land cover layer + legend",
          "Area stats by sub-zone",
          "Confusion matrix / OA / F1",
        ],
      },
      {
        id: "F-02",
        title: "Forest Status",
        desc: "Stable/Degraded/Recovering detection using LandTrendr/CCDC on HLS time-series data with seasonal compositing.",
        status: "live",
        priority: "high",
        data: [
          "HLS/Sentinel-2 time-series",
          "NDVI/NDMI/EVI index stacks",
          "Monthly composites",
        ],
        methods: [
          "LandTrendr change detection",
          "CCDC continuous monitoring",
          "Rule-based classification",
        ],
        outputs: [
          "Status map per period",
          "Breakpoint magnitude/duration",
          "Suspected anomaly list",
        ],
      },
      {
        id: "F-03",
        title: "Forest Types",
        desc: "Old-growth/Secondary/Regenerating/Mudflat classification with SAM-assisted labeling and active sampling.",
        status: "dev",
        priority: "med",
        data: [
          "Sentinel-2/HLS + field plots",
          "Spectral + texture features",
          "Stratified plot samples",
        ],
        methods: [
          "U-Net classification",
          "SAM label assist",
          "Active sampling strategy",
        ],
        outputs: [
          "Forest type map",
          "Priority protection zones",
          "Classification rulebook",
        ],
      },
      {
        id: "F-04",
        title: "Area Change",
        desc: "Quarterly gain/loss polygon attribution from multi-temporal composites with hotspot identification.",
        status: "live",
        priority: "high",
        data: [
          "HLS/Sentinel-2/Landsat series",
          "Monthly composites + cloud mask",
          "Drone/patrol verification",
        ],
        methods: [
          "LandTrendr/CCDC pipeline",
          "Change polygon extraction",
          "Attribution analysis",
        ],
        outputs: [
          "Gain/loss maps",
          "Area stats by sub-zone",
          "Top hotspot list + GeoPackage",
        ],
      },
      {
        id: "F-05",
        title: "Canopy Density",
        desc: "XGBoost regression for canopy percentage with seasonal normalization and drone calibration.",
        status: "dev",
        priority: "med",
        data: [
          "Sentinel-2/HLS bands",
          "Drone calibration plots",
          "Spectral indices + texture",
        ],
        methods: [
          "XGBoost regression",
          "Seasonal normalization",
          "Canopy class thresholds",
        ],
        outputs: [
          "Canopy % raster",
          "Dense/Medium/Sparse classes",
          "Seasonal trend analysis",
        ],
      },
      {
        id: "F-06",
        title: "3D Structure",
        desc: "Drone DSM/DTM/Canopy Height Model via WebODM photogrammetry with GCP validation.",
        status: "plan",
        priority: "low",
        data: [
          "Drone RGB + flight logs",
          "Ground control points",
          "Overlapping imagery + EXIF",
        ],
        methods: [
          "WebODM/ODM photogrammetry",
          "GCP-based georeferencing",
          "DSM-DTM differencing",
        ],
        outputs: [
          "Orthomosaic + DSM/DTM",
          "Canopy height map",
          "Structure metrics per plot",
        ],
      },
      {
        id: "F-07",
        title: "Stress Alerts",
        desc: "NDVI/NDMI anomaly detection via IsolationForest + Prophet with seasonal baseline correction. Weekly automated monitoring.",
        status: "live",
        priority: "crit",
        data: [
          "HLS 2-3 day revisit",
          "IoT salinity/water sensors",
          "Seasonal baseline indices",
        ],
        methods: [
          "IsolationForest anomaly detection",
          "Prophet seasonal decomposition",
          "Stress persistence filter",
        ],
        outputs: [
          "Health score raster",
          "Prolonged stress zone list",
          "Verification tickets + driver hints",
        ],
      },
      {
        id: "F-08",
        title: "Dieback Detection",
        desc: "Before/after canopy loss mapping with U-Net/SAM severity grading triggered by events.",
        status: "live",
        priority: "high",
        data: [
          "Satellite + drone imagery",
          "Before/after composites",
          "Field verification photos",
        ],
        methods: [
          "LandTrendr/CCDC detection",
          "U-Net/SAM patch extraction",
          "Severity grading rules",
        ],
        outputs: [
          "Dieback map + severity",
          "Before/after patches",
          "Intervention priority list",
        ],
      },
      {
        id: "F-09",
        title: "Regeneration",
        desc: "Seedling/sapling density monitoring via field plots with optional YOLOv8 counting from imagery.",
        status: "plan",
        priority: "med",
        data: [
          "Standard plot surveys",
          "Field photos + GPS",
          "Species/DBH/height data",
        ],
        methods: [
          "Statistical estimation",
          "Optional YOLOv8 detection",
          "Per-hectare extrapolation",
        ],
        outputs: [
          "Regeneration density/ha",
          "Low-regeneration zone map",
          "Nursery recommendations",
        ],
      },
      {
        id: "F-10",
        title: "Restoration Eval",
        desc: "Survival/growth tracking per planting lot using drone time-series and field app check-ins.",
        status: "dev",
        priority: "med",
        data: [
          "Drone surveys (1-3-6-12 mo)",
          "Field app check-in data",
          "Plot/lot reference polygons",
        ],
        methods: [
          "U-Net/SAM segmentation",
          "Multi-temporal alignment",
          "Survival rate estimation",
        ],
        outputs: [
          "Survival rate per lot",
          "Risk classification map",
          "Root cause analysis",
        ],
      },
      {
        id: "F-11",
        title: "NRT Forest Loss",
        desc: "Near-real-time deforestation alert system with SLA-based ticketing and community reporting integration.",
        status: "live",
        priority: "crit",
        data: [
          "HLS 2-3 day imagery",
          "Community reports",
          "Change detection indices",
        ],
        methods: [
          "LandTrendr/CCDC NRT pipeline",
          "False positive filtering",
          "Severity/confidence scoring",
        ],
        outputs: [
          "Alert tiles (weekly)",
          "SLA-tracked tickets",
          "Response time KPIs",
        ],
      },
      {
        id: "F-12",
        title: "Periodic Atlas",
        desc: "Quarterly/annual consolidated KPI reporting across all forest use cases with dashboard snapshots.",
        status: "plan",
        priority: "low",
        data: [
          "All F-01 to F-11 outputs",
          "KPI definitions",
          "Version-controlled datasets",
        ],
        methods: [
          "ETL harmonization pipeline",
          "Template-based reporting",
          "Dashboard export system",
        ],
        outputs: [
          "Standard map set",
          "KPI table by sub-zone",
          "Dashboard snapshot + PDF",
        ],
      },
    ],
  },
  {
    code: "B",
    name: "Biodiversity",
    short: "Biodiversity",
    color: T.tidal,
    accent: T.shallow,
    lightBg: T.mist,
    icon: "bird",
    useCases: [
      {
        id: "B-01",
        title: "Species Checklist",
        desc: "Seasonal species inventory with iNaturalist API integration and effort-normalized indicators.",
        status: "live",
        priority: "high",
        data: [
          "Field surveys + App",
          "iNaturalist records",
          "GPS/time + effort data",
        ],
        methods: [
          "Taxonomy standardization",
          "iNat API matching",
          "Effort normalization",
        ],
        outputs: [
          "Species checklist",
          "Observation point map",
          "Seasonal report + confidence",
        ],
      },
      {
        id: "B-02",
        title: "Camera Trap AI",
        desc: "MegaDetector pipeline for automatic blank/animal/person/vehicle classification with heatmap output.",
        status: "live",
        priority: "high",
        data: [
          "Camera trap JPEG + metadata",
          "Timestamp/location data",
          "Gold-standard labeled set",
        ],
        methods: [
          "MegaDetector v5",
          "Event grouping logic",
          "Spatial heatmap generation",
        ],
        outputs: [
          "Filtered image dataset",
          "Event counts by category",
          "Activity heatmap",
        ],
      },
      {
        id: "B-03",
        title: "Bioacoustics",
        desc: "BirdNET-Analyzer for bird and animal species detection from passive audio recorder deployments.",
        status: "dev",
        priority: "med",
        data: [
          "WAV/MP3 recordings",
          "GPS + time metadata",
          "Reference audio samples",
        ],
        methods: [
          "BirdNET-Analyzer",
          "Confidence filtering",
          "Activity index calculation",
        ],
        outputs: [
          "Species list by time block",
          "Acoustic activity index",
          "Decline warning alerts",
        ],
      },
      {
        id: "B-04",
        title: "Habitat Map",
        desc: "Critical habitat suitability modeling with restricted impact zones using U-Net/SAM on multi-source data.",
        status: "dev",
        priority: "high",
        data: [
          "GIS layers + species points",
          "RS products (F-01/F-03)",
          "Buffer zone definitions",
        ],
        methods: [
          "U-Net/SAM segmentation",
          "Feature stacking + buffers",
          "Expert habitat rules",
        ],
        outputs: [
          "Habitat suitability map",
          "Impact restriction zones",
          "Pressure overlay (B-06)",
        ],
      },
      {
        id: "B-05",
        title: "Invasive Species",
        desc: "Drone/satellite detection of invasive plant spread with prioritized removal action planning.",
        status: "plan",
        priority: "med",
        data: [
          "Drone/satellite imagery",
          "Confirmed invasive points",
          "Stratified validation data",
        ],
        methods: [
          "SAM label assistance",
          "U-Net classification",
          "Spread rate calculation",
        ],
        outputs: [
          "Invasive species map",
          "Removal priority ranking",
          "Before/after tracking",
        ],
      },
      {
        id: "B-06",
        title: "Habitat x Pressure",
        desc: "Conflict heatmap overlay between sensitive habitat zones and human activity pressure layers.",
        status: "plan",
        priority: "med",
        data: [
          "Habitat map + GPS routes",
          "Pressure tickets (P-*)",
          "Seasonal activity data",
        ],
        methods: [
          "Spatial join analysis",
          "Conflict score heatmap",
          "GIS aggregation",
        ],
        outputs: [
          "Conflict heatmap",
          "No-go / limited zones",
          "Seasonal route adjustments",
        ],
      },
      {
        id: "B-07",
        title: "Bio Trends",
        desc: "Long-term biodiversity trend analysis with IsolationForest anomaly detection for decline warnings.",
        status: "dev",
        priority: "high",
        data: [
          "B-01 to B-03 time-series",
          "Event counts over time",
          "Effort-normalized metrics",
        ],
        methods: [
          "IsolationForest anomaly",
          "Prophet trend analysis",
          "Effort standardization",
        ],
        outputs: [
          "Trend by species group",
          "Anomaly decline alerts",
          "Driver correlation hints",
        ],
      },
      {
        id: "B-08",
        title: "Knowledge Library",
        desc: "Labeled media archive with standardized taxonomy for training datasets and reference use.",
        status: "plan",
        priority: "low",
        data: [
          "Labeled media collection",
          "Taxonomy standards",
          "QA/QC metadata",
        ],
        methods: [
          "Taxonomy standardization",
          "BirdNET/iNat API tools",
          "Version-controlled storage",
        ],
        outputs: [
          "Media library",
          "Standard label set",
          "Training dataset exports",
        ],
      },
    ],
  },
  {
    code: "G",
    name: "Geomorphology",
    short: "Geomorphology",
    color: T.bark,
    accent: T.sand,
    lightBg: "#F5EDE3",
    icon: "mountain",
    useCases: [
      {
        id: "G-01",
        title: "Shoreline Track",
        desc: "Multi-temporal shoreline extraction with tide-aware compositing and erosion/accretion rate calculation.",
        status: "live",
        priority: "crit",
        data: [
          "RS multi-temporal imagery",
          "Tidal correction data",
          "Drone/GNSS reference",
        ],
        methods: [
          "U-Net/SAM extraction",
          "Tide-aware compositing",
          "Shoreline rate analytics",
        ],
        outputs: [
          "Shoreline positions",
          "Erosion/accretion rates",
          "Risk segment ranking",
        ],
      },
      {
        id: "G-02",
        title: "Erosion Hotspots",
        desc: "XGBoost + SHAP feature importance for ranking erosion/accretion zones with intervention recommendations.",
        status: "live",
        priority: "high",
        data: [
          "G-01 shoreline data",
          "DEM + tidal events",
          "Historical hotspot records",
        ],
        methods: [
          "XGBoost scoring model",
          "SHAP interpretability",
          "Priority scoring rules",
        ],
        outputs: [
          "Ranked hotspot list",
          "Causal factor analysis",
          "Intervention recommendations",
        ],
      },
      {
        id: "G-03",
        title: "Post-Storm Rapid",
        desc: "Drone rapid survey for damage mapping within 1-7 days after storm/surge events.",
        status: "live",
        priority: "crit",
        data: [
          "Drone rapid survey imagery",
          "Pre-event baseline",
          "GCP + field photos",
        ],
        methods: [
          "WebODM photogrammetry",
          "Change detection mapping",
          "Damage polygon extraction",
        ],
        outputs: [
          "Before/after orthomosaic",
          "Damage severity map",
          "Emergency response list",
        ],
      },
      {
        id: "G-04",
        title: "Turbidity/TSS",
        desc: "Sediment concentration monitoring via IoT sensors with anomaly alerts linked to forest stress.",
        status: "dev",
        priority: "med",
        data: [
          "TSS sensor time-series",
          "RS turbidity proxy",
          "Lab sample validation",
        ],
        methods: [
          "IsolationForest detection",
          "QC + spike removal",
          "Cross-link to F-07",
        ],
        outputs: [
          "TSS trend dashboard",
          "Turbidity spike alerts",
          "Sediment hotspot report",
        ],
      },
      {
        id: "G-05",
        title: "DEM & Flood",
        desc: "Drone-derived elevation model with flood-prone zone derivation for restoration species selection.",
        status: "dev",
        priority: "med",
        data: [
          "Drone DSM/DTM + GCP",
          "Tidal range data",
          "Existing land use data",
        ],
        methods: [
          "WebODM processing",
          "Flood-prone derivation",
          "Elevation zone mapping",
        ],
        outputs: [
          "DEM/DSM products",
          "Flood-prone zone map",
          "Species selection guide",
        ],
      },
      {
        id: "G-06",
        title: "Erosion Risk ML",
        desc: "ML-based erosion risk tiers with SHAP-explained feature importance for investment prioritization.",
        status: "plan",
        priority: "high",
        data: [
          "DEM + shoreline history",
          "Tidal/wave data",
          "Feature engineering set",
        ],
        methods: [
          "XGBoost risk model",
          "SHAP feature ranking",
          "Scenario-based tiers",
        ],
        outputs: [
          "Risk tier map",
          "Key factor explanations",
          "Investment priority list",
        ],
      },
      {
        id: "G-07",
        title: "Accretion Zones",
        desc: "Natural recovery zone identification from accretion trend analysis for restoration planning.",
        status: "plan",
        priority: "med",
        data: [
          "RS time-series + drone",
          "Tide normalization",
          "Quarterly change data",
        ],
        methods: [
          "LandTrendr/CCDC trends",
          "U-Net zone extraction",
          "Accretion rate metrics",
        ],
        outputs: [
          "Accretion zone map",
          "Recovery trend data",
          "Restoration site picks",
        ],
      },
      {
        id: "G-08",
        title: "Risk Dashboard",
        desc: "Integrated geomorphology risk view combining all G use cases for storm season operations.",
        status: "plan",
        priority: "low",
        data: [
          "All G-01 to G-07 outputs",
          "Event logs",
          "Dashboard configuration",
        ],
        methods: [
          "ETL + spatial joins",
          "Scoring rules engine",
          "Action list generation",
        ],
        outputs: [
          "Risk dashboard",
          "Threshold-based alerts",
          "Response action lists",
        ],
      },
    ],
  },
  {
    code: "W",
    name: "Hydrology",
    short: "Hydrology",
    color: "#1565A7",
    accent: "#64B5F6",
    lightBg: "#E8F4FD",
    icon: "water",
    useCases: [
      {
        id: "W-01",
        title: "Water Level/Tide",
        desc: "Real-time water level monitoring with Prophet short-term forecasting and tidal surge alerts.",
        status: "live",
        priority: "crit",
        data: [
          "IoT water level sensors",
          "Meteorological stations",
          "Manual calibration readings",
        ],
        methods: [
          "IsolationForest QC",
          "Prophet forecasting",
          "Threshold event detection",
        ],
        outputs: [
          "Real-time time-series",
          "Short-term forecast",
          "Surge event reports",
        ],
      },
      {
        id: "W-02",
        title: "Salinity Map",
        desc: "Spatiotemporal salinity gradient mapping with salinity shock threshold alerts.",
        status: "live",
        priority: "high",
        data: [
          "IoT salinity sensors",
          "Spatial sample points",
          "Lab validation results",
        ],
        methods: [
          "Anomaly detection",
          "GIS spatial interpolation",
          "Shock threshold rules",
        ],
        outputs: [
          "Salinity gradient map",
          "Shock event alerts",
          "Driver layer for F-07",
        ],
      },
      {
        id: "W-03",
        title: "Water Quality",
        desc: "Multi-parameter real-time dashboard for pH/DO/EC/TSS/Temp with drift correction and SHAP driver hints.",
        status: "live",
        priority: "high",
        data: [
          "Sonde pH/DO/EC/TSS/Temp",
          "Calibration logs",
          "Lab verification data",
        ],
        methods: [
          "IsolationForest detection",
          "SHAP driver analysis",
          "Drift correction",
        ],
        outputs: [
          "Real-time dashboard",
          "Anomaly event log",
          "QC calibration journal",
        ],
      },
      {
        id: "W-04",
        title: "Canal WQ Map",
        desc: "Water quality degradation heatmap snapped to canal network with hotspot ranking.",
        status: "dev",
        priority: "med",
        data: [
          "Sensor measurement points",
          "Canal network vector",
          "Weekly/monthly data",
        ],
        methods: ["Network snapping", "Heatmap aggregation", "Hotspot ranking"],
        outputs: [
          "Degradation heatmap",
          "Top hotspot list",
          "Optimal sensor placement",
        ],
      },
      {
        id: "W-05",
        title: "Driver Analysis",
        desc: "XGBoost + SHAP linking salinity/flood/thermal drivers to forest health indicators per sub-zone.",
        status: "dev",
        priority: "high",
        data: [
          "W-01 to W-03 data",
          "Forest health indices (F-07)",
          "Season normalization",
        ],
        methods: [
          "XGBoost regression",
          "SHAP local explanation",
          "Per-zone thresholds",
        ],
        outputs: [
          "Driver risk map",
          "Zone-specific thresholds",
          "Intervention suggestions",
        ],
      },
      {
        id: "W-06",
        title: "WQ Anomaly Alert",
        desc: "Real-time sudden DO drop/turbidity spike detection via IsolationForest with propagation tracking.",
        status: "live",
        priority: "crit",
        data: [
          "Real-time sensor streams",
          "QC-flagged data",
          "Field verification",
        ],
        methods: [
          "IsolationForest spike detect",
          "Propagation tracking",
          "SLA ticket generation",
        ],
        outputs: [
          "Instant alerts",
          "Investigation tickets",
          "Propagation timeline map",
        ],
      },
      {
        id: "W-07",
        title: "Seasonal Report",
        desc: "Wet/dry season baselines using Prophet decomposition with optimal restoration timing recommendations.",
        status: "plan",
        priority: "low",
        data: [
          "W-01 to W-03 history",
          "Seasonal baseline data",
          "Prophet decomposition",
        ],
        methods: [
          "Prophet seasonality",
          "Window recommendation",
          "KPI calculation",
        ],
        outputs: [
          "Seasonal baselines",
          "Planting window advice",
          "Hydrology KPI report",
        ],
      },
    ],
  },
  {
    code: "P",
    name: "Human Pressure",
    short: "Pressure",
    color: T.danger,
    accent: "#FF8A80",
    lightBg: "#FDE8E8",
    icon: "alert",
    useCases: [
      {
        id: "P-01",
        title: "Violation Hotspots",
        desc: "Spatial clustering of patrol tickets combined with RS change detection for hotspot mapping.",
        status: "live",
        priority: "crit",
        data: [
          "Patrol tickets + RS change",
          "Event type/severity",
          "Duplicate/false filters",
        ],
        methods: [
          "LandTrendr/CCDC change",
          "Spatial clustering",
          "Hotspot scoring",
        ],
        outputs: [
          "Hotspot map",
          "Recurrence profiles",
          "Patrol priority ranking",
        ],
      },
      {
        id: "P-02",
        title: "Intrusion Alert",
        desc: "YOLOv8/MegaDetector real-time detection from camera feeds with event grouping and SLA.",
        status: "live",
        priority: "crit",
        data: [
          "Camera images/video",
          "GPS + timestamp",
          "Night/blur filtering",
        ],
        methods: [
          "YOLOv8 detection",
          "MegaDetector classification",
          "Event severity grouping",
        ],
        outputs: [
          "Real-time event log",
          "Evidence media archive",
          "SLA-tracked tickets",
        ],
      },
      {
        id: "P-03",
        title: "Waste Detection",
        desc: "Drone and field app object detection for waste/dump sites with area/volume estimation.",
        status: "dev",
        priority: "high",
        data: [
          "Drone imagery + field app",
          "Geotagged waste photos",
          "Duplicate filtering",
        ],
        methods: [
          "YOLOv8 + SAM detection",
          "Area/volume proxy",
          "Priority scoring",
        ],
        outputs: ["Waste site map", "Size estimation", "Before/after evidence"],
      },
      {
        id: "P-04",
        title: "Pollution Source",
        desc: "Water quality anomaly proxy linked to discharge event tracing using IsolationForest + SHAP.",
        status: "dev",
        priority: "med",
        data: [
          "WQ sensors (W-03)",
          "Community reports",
          "Lab samples when needed",
        ],
        methods: [
          "IsolationForest detection",
          "SHAP driver hints",
          "Source proximity analysis",
        ],
        outputs: [
          "Anomaly events",
          "Suspected source list",
          "Investigation report",
        ],
      },
      {
        id: "P-05",
        title: "Tourism Load",
        desc: "GPS track heatmap and congestion metrics for managing tourist routes and carrying capacity.",
        status: "dev",
        priority: "med",
        data: [
          "GPS tracks + tour schedules",
          "Route geometries",
          "Visitor count data",
        ],
        methods: ["Map-matching", "Density clustering", "Congestion metrics"],
        outputs: [
          "Pressure heatmap",
          "Peak hour analysis",
          "Route capacity advice",
        ],
      },
      {
        id: "P-06",
        title: "Aquaculture",
        desc: "Boundary change detection comparing aquaculture expansion against permitted zones via RS.",
        status: "plan",
        priority: "high",
        data: [
          "RS imagery + permit records",
          "Historical boundaries",
          "Quarterly monitoring",
        ],
        methods: [
          "U-Net segmentation",
          "LandTrendr change",
          "Permit boundary overlay",
        ],
        outputs: [
          "Aquaculture zone map",
          "Encroachment alerts",
          "Permit compliance list",
        ],
      },
      {
        id: "P-07",
        title: "Community Reports",
        desc: "KoBoCollect offline GPS-enabled community feedback system with ticket workflow.",
        status: "live",
        priority: "med",
        data: [
          "KoBoCollect/Web forms",
          "GPS point/line/area",
          "Photo/media evidence",
        ],
        methods: [
          "Form validation",
          "GPS offline capture",
          "Ticket workflow engine",
        ],
        outputs: [
          "Report database",
          "Workflow SLA tracking",
          "Thematic report map",
        ],
      },
      {
        id: "P-08",
        title: "Recurrence",
        desc: "Repeat hotspot prediction using spatiotemporal clustering for optimized patrol scheduling.",
        status: "plan",
        priority: "med",
        data: [
          "Historical ticket archive",
          "RS change history",
          "Spatiotemporal features",
        ],
        methods: [
          "IsolationForest clustering",
          "Seasonal prediction",
          "Route optimization",
        ],
        outputs: [
          "Recurrence map",
          "Seasonal forecast",
          "Patrol schedule suggestions",
        ],
      },
      {
        id: "P-09",
        title: "Patrol KPIs",
        desc: "SMART conservation tool suite integration for patrol coverage, response time, and threat trend KPIs.",
        status: "plan",
        priority: "low",
        data: [
          "SMART patrol logs",
          "Ticket resolution data",
          "Threat taxonomy tags",
        ],
        methods: [
          "SMART suite analytics",
          "KPI calculation",
          "Trend visualization",
        ],
        outputs: [
          "Coverage KPIs",
          "Response time metrics",
          "Threat trend dashboard",
        ],
      },
    ],
  },
  {
    code: "C",
    name: "Blue Carbon",
    short: "Carbon",
    color: T.tidal,
    accent: "#80CBC4",
    lightBg: "#E0F2F1",
    icon: "carbon",
    useCases: [
      {
        id: "C-01",
        title: "AGB Baseline",
        desc: "Above-ground biomass mapping using field plots + XGBoost regression with stratified uncertainty.",
        status: "live",
        priority: "high",
        data: [
          "Standard field plots",
          "RS/drone features",
          "DBH/height/species data",
        ],
        methods: [
          "XGBoost regression",
          "Stratified uncertainty",
          "MRV-ready reporting",
        ],
        outputs: [
          "AGB map + uncertainty",
          "Error by forest type",
          "Plot QA/QC dataset",
        ],
      },
      {
        id: "C-02",
        title: "SOC Baseline",
        desc: "Soil organic carbon by depth per IPCC Wetlands Supplement with chain-of-custody QA.",
        status: "dev",
        priority: "high",
        data: [
          "Soil samples by depth",
          "Lab analysis (SOC/BD)",
          "Chain-of-custody logs",
        ],
        methods: [
          "IPCC Wetlands standards",
          "Spatial interpolation",
          "Uncertainty quantification",
        ],
        outputs: [
          "SOC baseline by depth",
          "QA/QC documentation",
          "SOC distribution map",
        ],
      },
      {
        id: "C-03",
        title: "Carbon Stock",
        desc: "Integrated AGB + SOC stock reporting by sub-zone with year-over-year trend tracking.",
        status: "dev",
        priority: "high",
        data: [
          "AGB + SOC baselines",
          "Forest area (F-01)",
          "Consistency checks",
        ],
        methods: [
          "IPCC Wetlands harmonize",
          "Unit standardization",
          "Co-benefits linking",
        ],
        outputs: [
          "Stock by sub-zone",
          "Annual trend data",
          "Green finance dataset",
        ],
      },
      {
        id: "C-04",
        title: "Reversal Risk",
        desc: "Near-real-time cover loss alert in carbon project zones with audit trail for verification.",
        status: "live",
        priority: "crit",
        data: [
          "HLS/Sentinel-2 imagery",
          "Patrol verification",
          "False positive filtering",
        ],
        methods: [
          "LandTrendr/CCDC pipeline",
          "Severity classification",
          "SLA ticket generation",
        ],
        outputs: [
          "Reversal alerts",
          "Rapid response tickets",
          "Audit trail package",
        ],
      },
      {
        id: "C-05",
        title: "MRV Periodic",
        desc: "IPCC Wetlands Monitoring-Reporting-Verification with evidence packaging for third-party validation.",
        status: "plan",
        priority: "high",
        data: [
          "Plots + RS + lab + logs",
          "Evidence package format",
          "Version-controlled data",
        ],
        methods: [
          "IPCC Wetlands standards",
          "QA/QC checklists",
          "Evidence bundling",
        ],
        outputs: ["MRV report", "Evidence package", "Transparency dashboard"],
      },
      {
        id: "C-06",
        title: "BAU Scenarios",
        desc: "Baseline (business-as-usual) vs intervention scenario modeling with Prophet trend projection.",
        status: "plan",
        priority: "med",
        data: [
          "Historical change data",
          "Intervention plans",
          "Scenario assumptions",
        ],
        methods: [
          "LandTrendr/CCDC history",
          "Prophet trend projection",
          "Scenario delta analysis",
        ],
        outputs: ["BAU baseline", "Project scenario", "Absorption/stock delta"],
      },
      {
        id: "C-07",
        title: "QA/QC Carbon",
        desc: "Comprehensive audit trail and validation-readiness scoring for third-party verification.",
        status: "plan",
        priority: "med",
        data: ["All metadata + logs", "Field forms", "Audit documentation"],
        methods: [
          "IPCC good practice refs",
          "Readiness scoring",
          "Checklist automation",
        ],
        outputs: ["QA/QC SOP", "Readiness checklist", "Audit trail archive"],
      },
      {
        id: "C-08",
        title: "Carbon Dashboard",
        desc: "Carbon x Biodiversity x Risk overlay dashboard for investor/CSR reporting and benefit sharing.",
        status: "plan",
        priority: "low",
        data: [
          "Carbon + bio + risk layers",
          "Dashboard configuration",
          "Version control",
        ],
        methods: [
          "ETL + spatial joins",
          "SHAP explanation layer",
          "Scoring rules engine",
        ],
        outputs: [
          "Multi-layer dashboard",
          "Investment priority map",
          "CSR/donor report export",
        ],
      },
    ],
  },
];

const ALERTS = [
  {
    id: 1,
    mod: "F",
    sev: "crit",
    title: "Stress anomaly Zone C3",
    body: "NDVI dropped 23% below seasonal baseline in sub-zone C3-North. Possible salinity/drought stress.",
    time: "12m",
    uc: "F-07",
  },
  {
    id: 2,
    mod: "W",
    sev: "crit",
    title: "DO critical Station W-07",
    body: "Dissolved oxygen at 1.8 mg/L, well below 4mg/L threshold. Possible upstream discharge event.",
    time: "34m",
    uc: "W-06",
  },
  {
    id: 3,
    mod: "P",
    sev: "high",
    title: "Vessel in restricted zone",
    body: "Unauthorized vessel detected via Camera B2 at buffer zone boundary.",
    time: "1h",
    uc: "P-02",
  },
  {
    id: 4,
    mod: "G",
    sev: "high",
    title: "Erosion spike SG-14",
    body: "Shoreline segment SG-14 shows 4.2m retreat since last survey cycle.",
    time: "2h",
    uc: "G-01",
  },
  {
    id: 5,
    mod: "C",
    sev: "med",
    title: "Reversal risk lot RH-07",
    body: "0.15ha canopy loss flagged in carbon project zone RH-07.",
    time: "5h",
    uc: "C-04",
  },
  {
    id: 6,
    mod: "F",
    sev: "high",
    title: "NRT loss block D-12",
    body: "0.3ha loss detected via NRT pipeline in block D-12. Pending verification.",
    time: "6h",
    uc: "F-11",
  },
];

const KPI = [
  {
    label: "Forest Cover",
    value: "7,148",
    unit: "ha",
    delta: -1.2,
    bad: true,
    mod: "F",
  },
  {
    label: "Active Alerts",
    value: "23",
    unit: "",
    delta: 8,
    bad: true,
    mod: "F",
  },
  {
    label: "Species",
    value: "347",
    unit: "spp",
    delta: 3.1,
    bad: false,
    mod: "B",
  },
  {
    label: "Erosion",
    value: "2.4",
    unit: "m/yr",
    delta: 12,
    bad: true,
    mod: "G",
  },
  {
    label: "WQ Index",
    value: "72",
    unit: "/100",
    delta: -4,
    bad: true,
    mod: "W",
  },
  {
    label: "Carbon",
    value: "1.24",
    unit: "MtC",
    delta: -0.3,
    bad: true,
    mod: "C",
  },
];

const PRIORITY_META = {
  crit: { label: "Critical", color: T.danger },
  high: { label: "High", color: T.warning },
  med: { label: "Medium", color: T.gray400 },
  low: { label: "Low", color: T.gray300 },
};
const STATUS_META = {
  live: { label: "Live", color: T.success, bg: T.foam },
  dev: { label: "In Dev", color: T.warning, bg: T.warningBg },
  plan: { label: "Planned", color: T.gray400, bg: T.gray100 },
};

// ─── ICONS ─────────────────────────────────────────
const I = {
  tree: (s = 20, c = "currentColor") => (
    <svg
      width={s}
      height={s}
      viewBox="0 0 24 24"
      fill="none"
      stroke={c}
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 22v-8" />
      <path d="M8 14l4-6 4 6H8z" />
      <path d="M5.5 20l6.5-10 6.5 10H5.5z" />
    </svg>
  ),
  bird: (s = 20, c = "currentColor") => (
    <svg
      width={s}
      height={s}
      viewBox="0 0 24 24"
      fill="none"
      stroke={c}
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="16" cy="7" r=".5" fill={c} />
      <path d="M3.4 18H12a8 8 0 0 0 8-8V7a4 4 0 0 0-7.28-2.3L2 20" />
      <path d="m20 7 2 .5-2 .5" />
      <path d="M10 18v3M14 17.75V21" />
    </svg>
  ),
  mountain: (s = 20, c = "currentColor") => (
    <svg
      width={s}
      height={s}
      viewBox="0 0 24 24"
      fill="none"
      stroke={c}
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m8 3 4 8 5-5 5 15H2L8 3z" />
    </svg>
  ),
  water: (s = 20, c = "currentColor") => (
    <svg
      width={s}
      height={s}
      viewBox="0 0 24 24"
      fill="none"
      stroke={c}
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
      <path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
      <path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
    </svg>
  ),
  alert: (s = 20, c = "currentColor") => (
    <svg
      width={s}
      height={s}
      viewBox="0 0 24 24"
      fill="none"
      stroke={c}
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
      <line x1="12" y1="9" x2="12" y2="13" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
  ),
  carbon: (s = 20, c = "currentColor") => (
    <svg
      width={s}
      height={s}
      viewBox="0 0 24 24"
      fill="none"
      stroke={c}
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M15 9.354a4 4 0 1 0 0 5.292" />
    </svg>
  ),
  home: (s = 20, c = "currentColor") => (
    <svg
      width={s}
      height={s}
      viewBox="0 0 24 24"
      fill="none"
      stroke={c}
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  ),
  map: (s = 20, c = "currentColor") => (
    <svg
      width={s}
      height={s}
      viewBox="0 0 24 24"
      fill="none"
      stroke={c}
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6" />
      <line x1="8" y1="2" x2="8" y2="18" />
      <line x1="16" y1="6" x2="16" y2="22" />
    </svg>
  ),
  bell: (s = 20, c = "currentColor") => (
    <svg
      width={s}
      height={s}
      viewBox="0 0 24 24"
      fill="none"
      stroke={c}
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
      <path d="M13.73 21a2 2 0 0 1-3.46 0" />
    </svg>
  ),
  layers: (s = 20, c = "currentColor") => (
    <svg
      width={s}
      height={s}
      viewBox="0 0 24 24"
      fill="none"
      stroke={c}
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polygon points="12 2 2 7 12 12 22 7 12 2" />
      <polyline points="2 17 12 22 22 17" />
      <polyline points="2 12 12 17 22 12" />
    </svg>
  ),
  search: (s = 18, c = "currentColor") => (
    <svg
      width={s}
      height={s}
      viewBox="0 0 24 24"
      fill="none"
      stroke={c}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  ),
  back: (s = 20, c = "currentColor") => (
    <svg
      width={s}
      height={s}
      viewBox="0 0 24 24"
      fill="none"
      stroke={c}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="15 18 9 12 15 6" />
    </svg>
  ),
  chevron: (s = 14, c = "currentColor") => (
    <svg
      width={s}
      height={s}
      viewBox="0 0 24 24"
      fill="none"
      stroke={c}
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="9 18 15 12 9 6" />
    </svg>
  ),
  close: (s = 20, c = "currentColor") => (
    <svg
      width={s}
      height={s}
      viewBox="0 0 24 24"
      fill="none"
      stroke={c}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  ),
  pin: (s = 14, c = "currentColor") => (
    <svg
      width={s}
      height={s}
      viewBox="0 0 24 24"
      fill="none"
      stroke={c}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  ),
};

// ─── MAIN APP ──────────────────────────────────────
export default function App() {
  const [tab, setTab] = useState("home");
  const [moduleCode, setModuleCode] = useState(null);
  const [ucDetail, setUcDetail] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQ, setSearchQ] = useState("");

  const openModule = (code) => {
    setModuleCode(code);
    setTab("module");
  };
  const openUC = (uc, mod) => setUcDetail({ ...uc, _mod: mod });
  const closeUC = () => setUcDetail(null);
  const goHome = () => {
    setModuleCode(null);
    setTab("home");
    setUcDetail(null);
  };

  const allUCs = MODULES.flatMap((m) =>
    m.useCases.map((uc) => ({ ...uc, _mod: m })),
  );
  const searchResults =
    searchQ.length > 1
      ? allUCs
          .filter(
            (uc) =>
              uc.id.toLowerCase().includes(searchQ.toLowerCase()) ||
              uc.title.toLowerCase().includes(searchQ.toLowerCase()) ||
              uc.desc.toLowerCase().includes(searchQ.toLowerCase()),
          )
          .slice(0, 8)
      : [];

  return (
    <div
      style={{
        width: "100%",
        maxWidth: 430,
        height: "100vh",
        margin: "0 auto",
        background: T.warmCream,
        fontFamily: T.fontBody,
        color: T.black,
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        position: "relative",
      }}
    >
      <link
        href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=Source+Sans+3:wght@300;400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600&display=swap"
        rel="stylesheet"
      />
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; -webkit-tap-highlight-color: transparent; }
        ::-webkit-scrollbar { width: 0; height: 0; }
        @keyframes slideUp { from { transform: translateY(100%); } to { transform: translateY(0); } }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes pulse { 0%,100% { opacity:1; } 50% { opacity:0.3; } }
        @keyframes blink { 50% { opacity: 0; } }
        body { margin: 0; background: #ddd; }
      `}</style>

      {/* Content */}
      <div
        style={{
          flex: 1,
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          position: "relative",
        }}
      >
        {searchOpen && (
          <SearchOverlay
            q={searchQ}
            setQ={setSearchQ}
            results={searchResults}
            onClose={() => {
              setSearchOpen(false);
              setSearchQ("");
            }}
            onSelect={(uc) => {
              openUC(uc, uc._mod);
              setSearchOpen(false);
              setSearchQ("");
            }}
          />
        )}
        {ucDetail && <UCSheet uc={ucDetail} onClose={closeUC} />}

        {tab === "home" && !searchOpen && !ucDetail && (
          <HomeScreen
            onModule={openModule}
            onSearch={() => setSearchOpen(true)}
          />
        )}
        {tab === "module" && moduleCode && !searchOpen && !ucDetail && (
          <ModuleScreen code={moduleCode} onBack={goHome} onUC={openUC} />
        )}
        {tab === "map" && !searchOpen && !ucDetail && <MapScreen />}
        {tab === "alerts" && !searchOpen && !ucDetail && (
          <AlertsScreen onUC={openUC} />
        )}
        {tab === "data" && !searchOpen && !ucDetail && <DataScreen />}
      </div>

      {/* Bottom Tab Bar */}
      <div
        style={{
          height: 78,
          background: T.white,
          borderTop: `1px solid ${T.gray200}`,
          display: "flex",
          justifyContent: "space-around",
          alignItems: "flex-start",
          paddingTop: 10,
          flexShrink: 0,
        }}
      >
        {[
          { id: "home", icon: "home", label: "Home" },
          { id: "map", icon: "map", label: "Map" },
          { id: "alerts", icon: "bell", label: "Alerts", badge: ALERTS.length },
          { id: "data", icon: "layers", label: "Data" },
        ].map((t) => {
          const active =
            tab === "module" && t.id === "home" ? true : tab === t.id;
          return (
            <div
              key={t.id}
              onClick={() => {
                setTab(t.id);
                setModuleCode(null);
                setUcDetail(null);
              }}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 3,
                cursor: "pointer",
                minWidth: 60,
                position: "relative",
              }}
            >
              <div
                style={{
                  color: active ? T.canopy : T.gray300,
                  position: "relative",
                }}
              >
                {I[t.icon](22, active ? T.canopy : T.gray300)}
                {t.badge && (
                  <div
                    style={{
                      position: "absolute",
                      top: -4,
                      right: -9,
                      width: 16,
                      height: 16,
                      borderRadius: 8,
                      background: T.danger,
                      border: `2px solid ${T.white}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 9,
                      fontWeight: 700,
                      color: "#fff",
                    }}
                  >
                    {t.badge}
                  </div>
                )}
              </div>
              <span
                style={{
                  fontSize: 10,
                  fontWeight: active ? 700 : 500,
                  color: active ? T.canopy : T.gray300,
                }}
              >
                {t.label}
              </span>
              {active && (
                <div
                  style={{
                    position: "absolute",
                    top: -10,
                    width: 20,
                    height: 3,
                    borderRadius: 2,
                    background: T.canopy,
                  }}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── HOME SCREEN ───────────────────────────────────
function HomeScreen({ onModule, onSearch }) {
  return (
    <div
      style={{ flex: 1, overflowY: "auto", WebkitOverflowScrolling: "touch" }}
    >
      <div
        style={{
          padding: "20px 20px 12px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div>
          <div
            style={{
              fontSize: 11,
              color: T.gray400,
              fontWeight: 600,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              fontFamily: T.fontMono,
            }}
          >
            Can Gio Biosphere Reserve
          </div>
          <div
            style={{
              fontFamily: T.fontDisplay,
              fontSize: 26,
              fontWeight: 700,
              color: T.black,
              marginTop: 4,
            }}
          >
            Mangrove <span style={{ color: T.canopy }}>Hub</span>
          </div>
        </div>
        <div
          onClick={onSearch}
          style={{
            width: 44,
            height: 44,
            borderRadius: 14,
            background: T.foam,
            border: `1px solid ${T.gray200}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: T.gray400,
            cursor: "pointer",
          }}
        >
          {I.search(18)}
        </div>
      </div>

      {/* KPI scroll */}
      <div
        style={{
          display: "flex",
          gap: 10,
          padding: "4px 20px 16px",
          overflowX: "auto",
        }}
      >
        {KPI.map((k) => {
          const mod = MODULES.find((m) => m.code === k.mod);
          return (
            <div
              key={k.label}
              style={{
                minWidth: 132,
                padding: "14px 16px",
                borderRadius: T.radius,
                background: mod.lightBg,
                border: `1px solid ${mod.accent}25`,
                flexShrink: 0,
              }}
            >
              <div
                style={{
                  fontSize: 10,
                  color: T.gray400,
                  fontWeight: 600,
                  textTransform: "uppercase",
                  letterSpacing: "0.04em",
                  fontFamily: T.fontMono,
                }}
              >
                {k.label}
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  gap: 3,
                  marginTop: 6,
                }}
              >
                <span
                  style={{
                    fontSize: 22,
                    fontWeight: 700,
                    fontFamily: T.fontMono,
                    color: T.black,
                  }}
                >
                  {k.value}
                </span>
                <span style={{ fontSize: 11, color: T.gray400 }}>{k.unit}</span>
              </div>
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 600,
                  color: k.bad ? T.danger : T.success,
                  marginTop: 5,
                }}
              >
                {k.delta > 0 ? "+" : ""}
                {k.delta}%
              </div>
            </div>
          );
        })}
      </div>

      {/* Alert Banner */}
      <div
        style={{
          margin: "0 20px 16px",
          borderRadius: T.radius,
          background: T.dangerBg,
          border: `1px solid ${T.dangerBorder}`,
          padding: "14px 16px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            marginBottom: 6,
          }}
        >
          <div
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              background: T.danger,
              boxShadow: `0 0 10px ${T.danger}50`,
              animation: "pulse 2s infinite",
            }}
          />
          <span style={{ fontSize: 14, fontWeight: 700, color: T.danger }}>
            {ALERTS.filter((a) => a.sev === "crit").length} Critical Alerts
          </span>
        </div>
        {ALERTS.filter((a) => a.sev === "crit").map((a) => (
          <div
            key={a.id}
            style={{ fontSize: 12, color: "#7C3030", marginTop: 4 }}
          >
            <span
              style={{
                fontFamily: T.fontMono,
                fontWeight: 600,
                color: T.danger,
              }}
            >
              {a.uc}
            </span>{" "}
            {a.title} -- {a.time} ago
          </div>
        ))}
      </div>

      {/* Module Grid */}
      <div style={{ padding: "0 20px" }}>
        <div
          style={{
            fontFamily: T.fontDisplay,
            fontSize: 16,
            fontWeight: 700,
            color: T.black,
            marginBottom: 12,
          }}
        >
          Monitoring Modules
        </div>
        <div
          style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}
        >
          {MODULES.map((m) => {
            const live = m.useCases.filter((u) => u.status === "live").length;
            const crit = m.useCases.filter((u) => u.priority === "crit").length;
            return (
              <div
                key={m.code}
                onClick={() => onModule(m.code)}
                style={{
                  borderRadius: T.radius,
                  padding: "16px 14px",
                  background: m.lightBg,
                  border: `1px solid ${m.accent}25`,
                  position: "relative",
                  overflow: "hidden",
                  cursor: "pointer",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    top: -15,
                    right: -15,
                    width: 55,
                    height: 55,
                    borderRadius: "50%",
                    background: `${m.accent}15`,
                  }}
                />
                <div style={{ color: m.color, marginBottom: 8 }}>
                  {I[m.icon](24, m.color)}
                </div>
                <div style={{ fontSize: 14, fontWeight: 700, color: T.black }}>
                  {m.short}
                </div>
                <div style={{ fontSize: 11, color: T.gray400, marginTop: 2 }}>
                  {m.useCases.length} use cases
                </div>
                <div
                  style={{
                    display: "flex",
                    gap: 5,
                    marginTop: 10,
                    flexWrap: "wrap",
                  }}
                >
                  <Pill label={`${live} Live`} color={T.success} />
                  {crit > 0 && <Pill label={`${crit} Crit`} color={T.danger} />}
                </div>
                <div
                  style={{
                    marginTop: 10,
                    height: 3,
                    borderRadius: 2,
                    background: `${m.color}15`,
                    overflow: "hidden",
                    display: "flex",
                  }}
                >
                  <div
                    style={{
                      width: `${(live / m.useCases.length) * 100}%`,
                      background: T.success,
                      borderRadius: 2,
                    }}
                  />
                  <div
                    style={{
                      width: `${(m.useCases.filter((u) => u.status === "dev").length / m.useCases.length) * 100}%`,
                      background: T.warning,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* AI Stack */}
      <div style={{ padding: "20px 20px 30px" }}>
        <div
          style={{
            fontFamily: T.fontDisplay,
            fontSize: 16,
            fontWeight: 700,
            color: T.black,
            marginBottom: 10,
          }}
        >
          AI/ML Pipeline
        </div>
        <div style={{ display: "flex", gap: 7, flexWrap: "wrap" }}>
          {[
            "U-Net",
            "XGBoost",
            "SHAP",
            "LandTrendr",
            "CCDC",
            "YOLOv8",
            "MegaDetector",
            "BirdNET",
            "SAM",
            "Prophet",
            "IsolationForest",
            "WebODM",
          ].map((t) => (
            <span
              key={t}
              style={{
                padding: "6px 11px",
                borderRadius: 8,
                background: T.foam,
                border: `1px solid ${T.mint}`,
                fontSize: 11,
                fontFamily: T.fontMono,
                fontWeight: 600,
                color: T.leaf,
              }}
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── MODULE SCREEN ─────────────────────────────────
function ModuleScreen({ code, onBack, onUC }) {
  const mod = MODULES.find((m) => m.code === code);
  const [filter, setFilter] = useState("all");
  if (!mod) return null;
  const filtered =
    filter === "all"
      ? mod.useCases
      : mod.useCases.filter(
          (uc) => uc.status === filter || uc.priority === filter,
        );
  const live = mod.useCases.filter((u) => u.status === "live").length;

  return (
    <div
      style={{ flex: 1, overflowY: "auto", WebkitOverflowScrolling: "touch" }}
    >
      <div
        style={{
          background: mod.color,
          padding: "16px 20px 22px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -40,
            right: -40,
            width: 130,
            height: 130,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.06)",
          }}
        />
        <div
          onClick={onBack}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 6,
            color: "rgba(255,255,255,0.7)",
            fontSize: 13,
            cursor: "pointer",
            marginBottom: 16,
          }}
        >
          {I.back(16, "rgba(255,255,255,0.7)")} Back
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div
            style={{
              width: 50,
              height: 50,
              borderRadius: 16,
              background: "rgba(255,255,255,0.15)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {I[mod.icon](26, "#fff")}
          </div>
          <div>
            <div
              style={{
                fontFamily: T.fontDisplay,
                fontSize: 22,
                fontWeight: 700,
                color: "#fff",
              }}
            >
              {mod.name}
            </div>
            <div
              style={{
                fontSize: 12,
                color: "rgba(255,255,255,0.65)",
                marginTop: 3,
              }}
            >
              {mod.useCases.length} use cases &middot; {live} live
            </div>
          </div>
        </div>
      </div>

      <div
        style={{
          display: "flex",
          gap: 8,
          padding: "14px 20px 10px",
          overflowX: "auto",
        }}
      >
        {[
          { k: "all", l: `All (${mod.useCases.length})` },
          { k: "live", l: "Live" },
          { k: "dev", l: "In Dev" },
          { k: "plan", l: "Planned" },
          { k: "crit", l: "Critical" },
        ].map((f) => (
          <button
            key={f.k}
            onClick={() => setFilter(f.k)}
            style={{
              padding: "8px 16px",
              borderRadius: 20,
              border: `1px solid ${filter === f.k ? mod.accent + "60" : T.gray200}`,
              background: filter === f.k ? mod.lightBg : "transparent",
              color: filter === f.k ? mod.color : T.gray400,
              fontSize: 12,
              fontWeight: 600,
              cursor: "pointer",
              whiteSpace: "nowrap",
              fontFamily: T.fontBody,
            }}
          >
            {f.l}
          </button>
        ))}
      </div>

      <div
        style={{
          padding: "6px 20px 30px",
          display: "flex",
          flexDirection: "column",
          gap: 10,
        }}
      >
        {filtered.map((uc) => (
          <div
            key={uc.id}
            onClick={() => onUC(uc, mod)}
            style={{
              padding: "16px",
              borderRadius: T.radius,
              background: T.white,
              border: `1px solid ${T.gray200}`,
              boxShadow: T.shadow1,
              cursor: "pointer",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                marginBottom: 7,
              }}
            >
              <span
                style={{
                  fontFamily: T.fontMono,
                  fontSize: 11,
                  fontWeight: 700,
                  color: mod.color,
                  background: mod.lightBg,
                  padding: "4px 10px",
                  borderRadius: 8,
                }}
              >
                {uc.id}
              </span>
              <span
                style={{
                  flex: 1,
                  fontSize: 15,
                  fontWeight: 700,
                  color: T.black,
                }}
              >
                {uc.title}
              </span>
              <div style={{ color: T.gray300 }}>{I.chevron(12, T.gray300)}</div>
            </div>
            <div
              style={{
                fontSize: 13,
                color: T.gray400,
                lineHeight: 1.55,
                marginBottom: 10,
                display: "-webkit-box",
                WebkitLineClamp: 2,
                WebkitBoxOrient: "vertical",
                overflow: "hidden",
              }}
            >
              {uc.desc}
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div
                style={{
                  width: 7,
                  height: 7,
                  borderRadius: "50%",
                  background: PRIORITY_META[uc.priority].color,
                }}
              />
              <span style={{ fontSize: 11, color: T.gray400 }}>
                {PRIORITY_META[uc.priority].label}
              </span>
              <Pill
                label={STATUS_META[uc.status].label}
                color={STATUS_META[uc.status].color}
                style={{ marginLeft: "auto" }}
              />
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div
            style={{
              textAlign: "center",
              padding: 30,
              color: T.gray300,
              fontSize: 14,
            }}
          >
            No use cases match this filter
          </div>
        )}
      </div>
    </div>
  );
}

// ─── UC DETAIL BOTTOM SHEET ────────────────────────
function UCSheet({ uc, onClose }) {
  const m = uc._mod;
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 100,
        display: "flex",
        flexDirection: "column",
        animation: "fadeIn 0.2s ease",
      }}
    >
      <div
        onClick={onClose}
        style={{ height: 50, background: "rgba(0,0,0,0.35)" }}
      />
      <div
        style={{
          flex: 1,
          background: T.white,
          borderTopLeftRadius: 26,
          borderTopRightRadius: 26,
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
          animation: "slideUp 0.3s ease-out",
          boxShadow: T.shadow3,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            padding: "12px 0 6px",
          }}
        >
          <div
            style={{
              width: 36,
              height: 4,
              borderRadius: 2,
              background: T.gray200,
            }}
          />
        </div>
        <div
          style={{
            flex: 1,
            overflowY: "auto",
            WebkitOverflowScrolling: "touch",
            padding: "0 24px 40px",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
              marginBottom: 14,
            }}
          >
            <div>
              <span
                style={{
                  fontFamily: T.fontMono,
                  fontSize: 14,
                  fontWeight: 700,
                  color: m.color,
                }}
              >
                {uc.id}
              </span>
              <h2
                style={{
                  fontFamily: T.fontDisplay,
                  fontSize: 24,
                  fontWeight: 700,
                  margin: "6px 0 0",
                  color: T.black,
                }}
              >
                {uc.title}
              </h2>
            </div>
            <div
              onClick={onClose}
              style={{
                padding: 6,
                cursor: "pointer",
                color: T.gray400,
                marginTop: 4,
              }}
            >
              {I.close(20, T.gray400)}
            </div>
          </div>
          <p
            style={{
              fontSize: 14,
              color: T.gray600,
              lineHeight: 1.7,
              marginBottom: 20,
            }}
          >
            {uc.desc}
          </p>

          <div style={{ display: "flex", gap: 10, marginBottom: 24 }}>
            <div
              style={{
                flex: 1,
                padding: "14px 16px",
                borderRadius: 14,
                background: STATUS_META[uc.status].bg,
                border: `1px solid ${STATUS_META[uc.status].color}25`,
              }}
            >
              <div
                style={{
                  fontSize: 10,
                  color: T.gray400,
                  fontWeight: 600,
                  textTransform: "uppercase",
                  letterSpacing: "0.06em",
                  fontFamily: T.fontMono,
                }}
              >
                Status
              </div>
              <div
                style={{
                  fontSize: 16,
                  fontWeight: 700,
                  color: STATUS_META[uc.status].color,
                  marginTop: 5,
                }}
              >
                {STATUS_META[uc.status].label}
              </div>
            </div>
            <div
              style={{
                flex: 1,
                padding: "14px 16px",
                borderRadius: 14,
                background: `${PRIORITY_META[uc.priority].color}10`,
                border: `1px solid ${PRIORITY_META[uc.priority].color}20`,
              }}
            >
              <div
                style={{
                  fontSize: 10,
                  color: T.gray400,
                  fontWeight: 600,
                  textTransform: "uppercase",
                  letterSpacing: "0.06em",
                  fontFamily: T.fontMono,
                }}
              >
                Priority
              </div>
              <div
                style={{
                  fontSize: 16,
                  fontWeight: 700,
                  color: PRIORITY_META[uc.priority].color,
                  marginTop: 5,
                }}
              >
                {PRIORITY_META[uc.priority].label}
              </div>
            </div>
          </div>

          {uc.data && (
            <DetailSection
              title="Data Sources"
              items={uc.data}
              accent={m.color}
            />
          )}
          {uc.methods && (
            <DetailSection
              title="AI/ML Methods"
              items={uc.methods}
              accent={m.color}
            />
          )}
          {uc.outputs && (
            <DetailSection
              title="Outputs"
              items={uc.outputs}
              accent={m.color}
            />
          )}

          <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
            <button
              style={{
                flex: 1,
                padding: "14px 0",
                borderRadius: 14,
                background: m.color,
                color: "#fff",
                border: "none",
                fontSize: 15,
                fontWeight: 700,
                fontFamily: T.fontBody,
                cursor: "pointer",
              }}
            >
              View on Map
            </button>
            <button
              style={{
                flex: 1,
                padding: "14px 0",
                borderRadius: 14,
                background: "transparent",
                color: m.color,
                border: `1.5px solid ${m.color}30`,
                fontSize: 15,
                fontWeight: 700,
                fontFamily: T.fontBody,
                cursor: "pointer",
              }}
            >
              Pipeline
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function DetailSection({ title, items, accent }) {
  return (
    <div style={{ marginBottom: 20 }}>
      <div
        style={{
          fontSize: 11,
          fontWeight: 700,
          color: accent,
          textTransform: "uppercase",
          letterSpacing: "0.06em",
          marginBottom: 10,
          fontFamily: T.fontMono,
        }}
      >
        {title}
      </div>
      {items.map((item, i) => (
        <div
          key={i}
          style={{
            display: "flex",
            alignItems: "flex-start",
            gap: 10,
            padding: "6px 0",
            fontSize: 13,
            color: T.gray600,
            lineHeight: 1.6,
          }}
        >
          <div
            style={{
              width: 5,
              height: 5,
              borderRadius: "50%",
              background: `${accent}40`,
              marginTop: 8,
              flexShrink: 0,
            }}
          />
          {item}
        </div>
      ))}
    </div>
  );
}

// ─── MAP SCREEN ────────────────────────────────────
function MapScreen() {
  const [layers, setLayers] = useState(["forest", "alerts"]);
  const toggle = (id) =>
    setLayers((p) => (p.includes(id) ? p.filter((l) => l !== id) : [...p, id]));
  const layerDef = [
    { id: "forest", name: "Forest Cover", color: T.canopy },
    { id: "alerts", name: "Stress Alerts", color: T.danger },
    { id: "shore", name: "Shoreline", color: T.bark },
    { id: "salinity", name: "Salinity", color: "#1565A7" },
    { id: "pressure", name: "Violations", color: T.danger },
    { id: "carbon", name: "Carbon Stock", color: T.tidal },
  ];

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
      <div style={{ padding: "16px 20px 8px" }}>
        <div
          style={{
            fontFamily: T.fontDisplay,
            fontSize: 22,
            fontWeight: 700,
            color: T.black,
          }}
        >
          GIS Map
        </div>
        <div style={{ fontSize: 12, color: T.gray400, marginTop: 2 }}>
          Multi-layer spatial viewer
        </div>
      </div>
      <div
        style={{
          flex: 1,
          margin: "8px 16px 0",
          borderRadius: 20,
          overflow: "hidden",
          position: "relative",
          border: `1px solid ${T.gray200}`,
          background: T.paleGreen,
        }}
      >
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 380 500"
          style={{ position: "absolute" }}
        >
          <defs>
            <pattern
              id="mg"
              width="24"
              height="24"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 24 0 L 0 0 0 24"
                fill="none"
                stroke={T.gray200}
                strokeWidth="0.5"
              />
            </pattern>
            <radialGradient id="z1" cx="48%" cy="40%" r="28%">
              <stop offset="0%" stopColor={T.canopy} stopOpacity="0.25" />
              <stop offset="100%" stopColor={T.canopy} stopOpacity="0.04" />
            </radialGradient>
            <radialGradient id="z2" cx="38%" cy="58%" r="20%">
              <stop offset="0%" stopColor={T.leaf} stopOpacity="0.2" />
              <stop offset="100%" stopColor={T.leaf} stopOpacity="0.03" />
            </radialGradient>
          </defs>
          <rect width="380" height="500" fill="url(#mg)" />
          <ellipse
            cx="185"
            cy="195"
            rx="115"
            ry="85"
            fill="url(#z1)"
            stroke={T.mint}
            strokeWidth="1"
          />
          <ellipse
            cx="148"
            cy="280"
            rx="80"
            ry="60"
            fill="url(#z2)"
            stroke={T.mint}
            strokeWidth="0.8"
          />
          <path
            d="M 0 360 Q 95 340 190 365 T 380 355"
            fill="none"
            stroke={T.shallow}
            strokeWidth="2.5"
            opacity="0.4"
          />
          <path
            d="M 0 395 Q 110 375 210 398 T 380 390"
            fill="none"
            stroke={T.shallow}
            strokeWidth="1.8"
            opacity="0.25"
          />
          <g>
            <circle cx="180" cy="175" r="8" fill={T.danger} opacity="0.15">
              <animate
                attributeName="r"
                values="8;15;8"
                dur="2s"
                repeatCount="indefinite"
              />
            </circle>
            <circle cx="180" cy="175" r="5" fill={T.danger} />
            <circle cx="180" cy="175" r="2" fill="#fff" />
          </g>
          <g>
            <circle cx="222" cy="240" r="5" fill={T.warning} opacity="0.12">
              <animate
                attributeName="r"
                values="5;10;5"
                dur="2.5s"
                repeatCount="indefinite"
              />
            </circle>
            <circle cx="222" cy="240" r="4" fill={T.warning} />
          </g>
          <circle cx="135" cy="270" r="3.5" fill={T.tidal} />
        </svg>
        <div
          style={{
            position: "absolute",
            right: 12,
            top: 12,
            display: "flex",
            flexDirection: "column",
            gap: 4,
          }}
        >
          {["+", "-"].map((l) => (
            <div
              key={l}
              style={{
                width: 40,
                height: 40,
                borderRadius: 12,
                background: T.white,
                border: `1px solid ${T.gray200}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 20,
                color: T.dark,
                boxShadow: T.shadow1,
                cursor: "pointer",
              }}
            >
              {l}
            </div>
          ))}
        </div>
        <div
          style={{
            position: "absolute",
            bottom: 12,
            left: 12,
            background: "rgba(255,255,255,0.92)",
            borderRadius: 10,
            padding: "8px 12px",
            fontSize: 11,
            fontFamily: T.fontMono,
            color: T.gray400,
            display: "flex",
            alignItems: "center",
            gap: 6,
            border: `1px solid ${T.gray200}`,
          }}
        >
          {I.pin(12, T.canopy)} 10.4113 N, 106.8943 E
        </div>
      </div>
      <div style={{ padding: "12px 16px 8px" }}>
        <div style={{ display: "flex", gap: 7, flexWrap: "wrap" }}>
          {layerDef.map((l) => {
            const on = layers.includes(l.id);
            return (
              <div
                key={l.id}
                onClick={() => toggle(l.id)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 7,
                  padding: "8px 12px",
                  borderRadius: 12,
                  background: on ? `${l.color}10` : T.cream,
                  border: `1px solid ${on ? l.color + "35" : T.gray200}`,
                  cursor: "pointer",
                  transition: "all 0.15s",
                }}
              >
                <div
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: 3,
                    background: on ? l.color : T.gray300,
                    transition: "background 0.15s",
                  }}
                />
                <span
                  style={{
                    fontSize: 12,
                    fontWeight: on ? 700 : 500,
                    color: on ? T.black : T.gray400,
                  }}
                >
                  {l.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ─── ALERTS SCREEN ─────────────────────────────────
function AlertsScreen({ onUC }) {
  return (
    <div
      style={{ flex: 1, overflowY: "auto", WebkitOverflowScrolling: "touch" }}
    >
      <div style={{ padding: "16px 20px 0" }}>
        <div
          style={{
            fontFamily: T.fontDisplay,
            fontSize: 22,
            fontWeight: 700,
            color: T.black,
          }}
        >
          Alerts
        </div>
        <div style={{ fontSize: 12, color: T.gray400, marginTop: 2 }}>
          Real-time monitoring notifications
        </div>
      </div>
      <div style={{ display: "flex", gap: 10, padding: "14px 20px" }}>
        {[
          {
            label: "Critical",
            count: ALERTS.filter((a) => a.sev === "crit").length,
            color: T.danger,
            bg: T.dangerBg,
          },
          {
            label: "High",
            count: ALERTS.filter((a) => a.sev === "high").length,
            color: T.warning,
            bg: T.warningBg,
          },
          {
            label: "Medium",
            count: ALERTS.filter((a) => a.sev === "med").length,
            color: T.gray400,
            bg: T.gray100,
          },
        ].map((s) => (
          <div
            key={s.label}
            style={{
              flex: 1,
              padding: "14px 10px",
              borderRadius: 14,
              background: s.bg,
              textAlign: "center",
              border: `1px solid ${s.color}15`,
            }}
          >
            <div
              style={{
                fontSize: 24,
                fontWeight: 700,
                fontFamily: T.fontMono,
                color: s.color,
              }}
            >
              {s.count}
            </div>
            <div
              style={{
                fontSize: 10,
                color: T.gray400,
                marginTop: 2,
                fontWeight: 600,
              }}
            >
              {s.label}
            </div>
          </div>
        ))}
      </div>
      <div
        style={{
          padding: "0 20px 30px",
          display: "flex",
          flexDirection: "column",
          gap: 10,
        }}
      >
        {ALERTS.map((a) => {
          const mod = MODULES.find((m) => m.code === a.mod);
          const uc = mod?.useCases.find((u) => u.id === a.uc);
          const sevColor =
            a.sev === "crit"
              ? T.danger
              : a.sev === "high"
                ? T.warning
                : T.gray400;
          return (
            <div
              key={a.id}
              onClick={() => uc && onUC(uc, mod)}
              style={{
                padding: "16px",
                borderRadius: T.radius,
                background: T.white,
                border: `1px solid ${T.gray200}`,
                boxShadow: T.shadow1,
                cursor: "pointer",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  marginBottom: 7,
                }}
              >
                <div
                  style={{
                    width: 9,
                    height: 9,
                    borderRadius: "50%",
                    background: sevColor,
                    boxShadow:
                      a.sev === "crit" ? `0 0 10px ${T.danger}40` : "none",
                    flexShrink: 0,
                  }}
                />
                <span
                  style={{
                    flex: 1,
                    fontSize: 14,
                    fontWeight: 700,
                    color: T.black,
                  }}
                >
                  {a.title}
                </span>
                <span
                  style={{
                    fontSize: 11,
                    color: T.gray400,
                    fontFamily: T.fontMono,
                  }}
                >
                  {a.time}
                </span>
              </div>
              <div
                style={{
                  fontSize: 13,
                  color: T.gray600,
                  lineHeight: 1.55,
                  marginBottom: 10,
                }}
              >
                {a.body}
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span
                  style={{
                    fontFamily: T.fontMono,
                    fontSize: 10,
                    fontWeight: 700,
                    color: mod?.color,
                    background: mod?.lightBg,
                    padding: "3px 9px",
                    borderRadius: 7,
                  }}
                >
                  {a.uc}
                </span>
                <span style={{ fontSize: 11, color: T.gray400 }}>
                  {mod?.short}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── DATA SCREEN ───────────────────────────────────
function DataScreen() {
  const items = [
    {
      name: "Forest Cover (10m)",
      src: "Sentinel-2",
      freq: "Monthly",
      mod: MODULES[0],
    },
    {
      name: "Forest Status Map",
      src: "LandTrendr",
      freq: "Weekly",
      mod: MODULES[0],
    },
    {
      name: "Canopy Density",
      src: "HLS + Drone",
      freq: "Quarterly",
      mod: MODULES[0],
    },
    {
      name: "Species Observations",
      src: "Field + iNat",
      freq: "Seasonal",
      mod: MODULES[1],
    },
    {
      name: "Camera Trap Events",
      src: "MegaDetector",
      freq: "Daily",
      mod: MODULES[1],
    },
    {
      name: "Habitat Suitability",
      src: "RS + GIS",
      freq: "Annual",
      mod: MODULES[1],
    },
    {
      name: "Shoreline Position",
      src: "RS multi-temp",
      freq: "6 months",
      mod: MODULES[2],
    },
    {
      name: "DEM / Flood Zones",
      src: "Drone DSM",
      freq: "Campaign",
      mod: MODULES[2],
    },
    {
      name: "Water Level / Tides",
      src: "IoT Sensor",
      freq: "Real-time",
      mod: MODULES[3],
    },
    {
      name: "Salinity Gradient",
      src: "IoT + Interp",
      freq: "Hourly",
      mod: MODULES[3],
    },
    {
      name: "Violation Hotspots",
      src: "Patrols + RS",
      freq: "Weekly",
      mod: MODULES[4],
    },
    {
      name: "Tourism Heatmap",
      src: "GPS Tracks",
      freq: "Daily",
      mod: MODULES[4],
    },
    {
      name: "Carbon Stock (AGB)",
      src: "Plots + RS",
      freq: "Annual",
      mod: MODULES[5],
    },
    {
      name: "SOC Distribution",
      src: "Lab + Interp",
      freq: "3-5 years",
      mod: MODULES[5],
    },
  ];

  return (
    <div
      style={{ flex: 1, overflowY: "auto", WebkitOverflowScrolling: "touch" }}
    >
      <div style={{ padding: "16px 20px 0" }}>
        <div
          style={{
            fontFamily: T.fontDisplay,
            fontSize: 22,
            fontWeight: 700,
            color: T.black,
          }}
        >
          Data Layers
        </div>
        <div style={{ fontSize: 12, color: T.gray400, marginTop: 2 }}>
          Satellite, drone, IoT, and field survey products
        </div>
      </div>
      <div
        style={{
          padding: "14px 20px 30px",
          display: "flex",
          flexDirection: "column",
          gap: 8,
        }}
      >
        {items.map((l) => (
          <div
            key={l.name}
            style={{
              padding: "14px 16px",
              borderRadius: T.radius,
              background: T.white,
              border: `1px solid ${T.gray200}`,
              display: "flex",
              alignItems: "center",
              gap: 14,
              boxShadow: T.shadow1,
              cursor: "pointer",
            }}
          >
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: 12,
                background: l.mod.lightBg,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              {I[l.mod.icon](18, l.mod.color)}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div
                style={{
                  fontSize: 14,
                  fontWeight: 700,
                  color: T.black,
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
              >
                {l.name}
              </div>
              <div style={{ fontSize: 12, color: T.gray400, marginTop: 3 }}>
                {l.src} &middot;{" "}
                <span
                  style={{
                    color:
                      l.freq === "Real-time"
                        ? T.success
                        : l.freq === "Hourly"
                          ? T.success
                          : T.gray400,
                    fontWeight:
                      l.freq === "Real-time" || l.freq === "Hourly" ? 700 : 400,
                  }}
                >
                  {l.freq}
                </span>
              </div>
            </div>
            <div style={{ color: T.gray300 }}>{I.chevron(12, T.gray300)}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── SEARCH OVERLAY ────────────────────────────────
function SearchOverlay({ q, setQ, results, onClose, onSelect }) {
  const ref = useRef(null);
  useEffect(() => {
    ref.current?.focus();
  }, []);
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 90,
        background: T.white,
        display: "flex",
        flexDirection: "column",
        animation: "fadeIn 0.15s ease",
      }}
    >
      <div
        style={{
          padding: "14px 20px",
          display: "flex",
          alignItems: "center",
          gap: 12,
          borderBottom: `1px solid ${T.gray200}`,
        }}
      >
        <div onClick={onClose} style={{ color: T.gray400, cursor: "pointer" }}>
          {I.back(20, T.gray400)}
        </div>
        <input
          ref={ref}
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search use cases..."
          style={{
            flex: 1,
            height: 44,
            borderRadius: 14,
            background: T.paleGreen,
            border: `1.5px solid ${T.canopy}25`,
            color: T.black,
            fontSize: 15,
            padding: "0 16px",
            outline: "none",
            fontFamily: T.fontBody,
          }}
        />
      </div>
      <div style={{ flex: 1, overflowY: "auto", padding: "0 20px" }}>
        {q.length <= 1 && (
          <div
            style={{
              padding: "40px 0",
              textAlign: "center",
              color: T.gray300,
              fontSize: 14,
            }}
          >
            Search across all 52 use cases
          </div>
        )}
        {q.length > 1 && results.length === 0 && (
          <div
            style={{
              padding: "40px 0",
              textAlign: "center",
              color: T.gray300,
              fontSize: 14,
            }}
          >
            No results found
          </div>
        )}
        {results.map((uc) => (
          <div
            key={uc.id}
            onClick={() => onSelect(uc)}
            style={{
              padding: "14px 0",
              borderBottom: `1px solid ${T.gray100}`,
              display: "flex",
              alignItems: "center",
              gap: 12,
              cursor: "pointer",
            }}
          >
            <span
              style={{
                fontFamily: T.fontMono,
                fontSize: 11,
                fontWeight: 700,
                color: uc._mod.color,
                background: uc._mod.lightBg,
                padding: "4px 10px",
                borderRadius: 8,
                flexShrink: 0,
              }}
            >
              {uc.id}
            </span>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: 14, fontWeight: 600, color: T.black }}>
                {uc.title}
              </div>
              <div style={{ fontSize: 12, color: T.gray400, marginTop: 2 }}>
                {uc._mod.name}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── SHARED ────────────────────────────────────────
function Pill({ label, color, style: s }) {
  return (
    <span
      style={{
        fontSize: 10,
        fontWeight: 700,
        color,
        background: `${color}12`,
        padding: "3px 9px",
        borderRadius: 6,
        ...s,
      }}
    >
      {label}
    </span>
  );
}
