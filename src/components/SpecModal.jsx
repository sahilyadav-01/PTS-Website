import React, { useEffect } from 'react';

const SPEC_DATA = {
  nsv: {
    title: "Network Survey Vehicles (NSV) — Full Technical Specification",
    id: "PTS-SPEC-NSV-REV4",
    features: [
      { name: "Laser Profilometer", detail: "Class 1 100Hz point lasers with 0.05mm vertical resolution" },
      { name: "Crack Measurement", detail: "3D transverse laser beam measuring up to 4.2m lane width" },
      { name: "GNSS Integration", detail: "Applanix POS LV dual-antenna RTK-DGPS with <2cm accuracy" },
      { name: "Right-of-Way Cameras", detail: "4K global shutter industrial cameras synchronized with DMI pulses" },
      { name: "Acquisition Software", detail: "Multi-platform NSV acquisition software and telemetry bus compatibility" }
    ]
  },
  fwd: {
    title: "Falling Weight Deflectometer (FWD / HWD) — Technical Specification",
    id: "PTS-SPEC-FWD-REV3",
    features: [
      { name: "Impulse Load Cell", detail: "Piezoelectric load cell rated 30kN to 120kN (HWD up to 250kN)" },
      { name: "Geophone Sensor Array", detail: "7 to 9 seismic geophones with ±0.1 µm resolution" },
      { name: "Drop Height Control", detail: "Automated hydraulic drop catch release complying with AASHTO R32" },
      { name: "Moduli Back-Calculation", detail: "Integrated layer moduli inversion supporting ELMOD & BAKFAA" }
    ]
  },
  mbiu: {
    title: "Mobile Bridge Inspection Units (MBIU) — Technical Specification",
    id: "PTS-SPEC-MBIU-REV2",
    features: [
      { name: "Articulated Boom Reach", detail: "Under-deck reach up to 21 meters with 360-degree continuous rotation" },
      { name: "Proportional Hydraulic Valves", detail: "Danfoss / Rexroth electro-proportional spool valves with CANbus feedback" },
      { name: "Wireless Remote Telemetry", detail: "Dual-band 2.4GHz / 900MHz frequency-hopping remote control with SIL-3 e-stop" },
      { name: "Interlock Safety Sensors", detail: "Redundant inclinometers and outrigger ground-pressure interlocks" }
    ]
  },
  software: {
    title: "Civil Survey Software & Data Pipeline Specification",
    id: "PTS-SPEC-SW-REV5",
    features: [
      {
        name: "Software Developer",
        detail: (
          <>
            All processing software is developed and engineered by{' '}
            <a
              href="https://skonetechsupport.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary font-semibold underline decoration-secondary/50 underline-offset-2 hover:text-secondary transition-colors"
            >
              S&apos;KOne Tech Support
            </a>
          </>
        )
      },
      { name: "Roughness Analytics", detail: "AASHTO standard quarter-car simulation filtering for IRI and RN" },
      { name: "Temperature Corrections", detail: "Automated BELLS3 asphalt temperature normalization for deflection moduli" },
      { name: "GIS Shapefile Ingestion", detail: "Direct export to ArcGIS, QGIS, and Google Earth KML with dynamic chainage" },
      { name: "QA/QC Audit Pipeline", detail: "100% anomaly detection and automated spike rejection algorithms" }
    ]
  },
  retroreflectometer: {
    title: "Retroreflectometer — Technical Specification",
    id: "PTS-PROD-RETR-REV1",
    features: [
      { name: "Observation Geometry", detail: "Standard 30m geometry (ASTM E1710 & EN 1436) for road markings; ASTM E1709 for signs" },
      { name: "Measured Quantities", detail: "Nighttime retroreflection (RL), daytime luminance (Qd), and sign retroreflection (RA)" },
      { name: "Field Conditions", detail: "Supports dry, wet-recovery, and continuous-wetting pavement marking measurements" },
      { name: "Data & Traceability", detail: "Built-in GNSS positioning, timestamped audit logs, and CSV / GIS shapefile export" }
    ]
  },
  fwdSoftware: {
    title: "FWD Data Processing Software — Technical Specification",
    id: "PTS-PROD-FWDSW-REV1",
    features: [
      {
        name: "Software Developer",
        detail: (
          <>
            Developed and maintained by{' '}
            <a
              href="https://skonetechsupport.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary font-semibold underline decoration-secondary/50 underline-offset-2 hover:text-secondary transition-colors"
            >
              S&apos;KOne Tech Support
            </a>
          </>
        )
      },
      { name: "Drop File QA/QC", detail: "Automated seating-drop filtering, load consistency checks, and sensor spike detection (ASTM D4694)" },
      { name: "Corrections & Scaling", detail: "BELLS3 asphalt temperature correction and standardized 40 kN / 50 kN load normalization" },
      { name: "Structural Analysis", detail: "Multi-layer elastic moduli back-calculation, subgrade modulus, and Effective Structural Number (SNeff)" },
      { name: "Export Formats", detail: "Interoperable with ELMOD / BAKFAA plus direct CSV, Excel, SHP, and GeoJSON outputs" }
    ]
  }
};

export default function SpecModal({ specKey, onClose }) {
  useEffect(() => {
    if (!specKey) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [specKey, onClose]);

  if (!specKey) return null;
  const spec = SPEC_DATA[specKey] || SPEC_DATA.nsv;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="spec-modal-title"
      className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-surface-container-high overflow-hidden flex flex-col max-h-[90vh]"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 sm:p-6 border-b border-surface-container-high flex items-start sm:items-center justify-between gap-3 bg-surface-container-low">
          <div className="min-w-0">
            <span className="font-mono text-xs text-primary-container font-bold">{spec.id}</span>
            <h3 id="spec-modal-title" className="text-base sm:text-lg font-bold text-primary mt-0.5 leading-snug">{spec.title}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close specifications"
            className="shrink-0 w-8 h-8 rounded-full hover:bg-surface-container-high flex items-center justify-center text-on-surface-variant hover:text-primary transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-6 overflow-y-auto flex flex-col gap-4">
          <div className="text-sm text-on-surface-variant">
            Full compliance specifications for instrumentation deployment, maintenance lifecycle, and diagnostic benchmarking:
          </div>

          <div className="flex flex-col gap-3">
            {spec.features.map((feat, idx) => (
              <div key={idx} className="p-3.5 rounded-xl bg-surface-container border border-surface-container-high flex flex-col gap-1">
                <span className="font-mono text-xs text-secondary font-bold uppercase">{feat.name}</span>
                <span className="text-sm text-on-surface">{feat.detail}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-surface-container-low border-t border-surface-container-high flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-mono text-on-surface-variant">
            {specKey === 'retroreflectometer' ? 'ASTM E1710 / EN 1436 Calibrated' : 'PTS Technical Specifications'}
          </span>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded bg-primary-container text-on-primary font-bold text-xs uppercase tracking-wider hover:bg-primary transition-colors"
          >
            Close Specifications
          </button>
        </div>
      </div>
    </div>
  );
}
