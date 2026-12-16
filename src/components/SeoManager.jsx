import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const SITE_URL = 'https://perfecttechsolutions.in';
const DEFAULT_IMAGE = `${SITE_URL}/nsv-vehicle.jpg`;

const ROUTE_META = {
  '/': {
    title: 'Perfect Tech Solutions (PTS) | Infrastructure Survey & Inspection Systems Engineering',
    description:
      'Specialized technical engineering partner for Network Survey Vehicles (NSV), Falling Weight Deflectometers (FWD/HWD), Mobile Bridge Inspection Units (MBIU), retroreflectometer calibration, and genuine spare parts.',
  },
  '/about': {
    title: 'About PTS | Perfect Tech Solutions — Road & Bridge Inspection Engineering',
    description:
      'Learn about Perfect Tech Solutions (PTS): multi-brand NSV, FWD, MBIU, and retroreflectometer repair, custom cable manufacturing, PCB diagnostics, and survey software support.',
  },
  '/services': {
    title: 'Engineering Services & Spare Parts | Perfect Tech Solutions (PTS)',
    description:
      'Lifecycle engineering, diagnostics, preventive maintenance, retroreflectometer calibration, and OEM/replacement spare parts for NSV, FWD/HWD, and MBIU fleets.',
  },
  '/nsv': {
    title: 'Network Survey Vehicle (NSV) Repair & Engineering | PTS',
    description:
      'NSV laser profilometer alignment, transverse rutting beams, DGPS/IMU synchronization, DAQ trunk cabling, and spare parts support by Perfect Tech Solutions.',
  },
  '/fwd': {
    title: 'Falling Weight Deflectometer (FWD/HWD) Service & Support | PTS',
    description:
      'Complete FWD and HWD repair, AASHTO R32 / ASTM D4694 geophone & load cell diagnostics, hydraulic drop servicing, spare parts, and data processing software support.',
  },
  '/mbiu': {
    title: 'Mobile Bridge Inspection Unit (MBIU) Engineering | PTS',
    description:
      'Electro-hydraulic proportional valve servicing, SIL-3 wireless radio remote rebuilds, safety interlock certification, and spare parts for MBIU bridge inspection units.',
  },
  '/software-and-data': {
    title: 'Survey Software & Data Processing Workflows | PTS',
    description:
      'Quarter-car IRI calculation, rut depth filtering, BELLS3 temperature normalization, FWD moduli back-calculation, and GIS shapefile deliverables.',
  },
  '/retroreflectometer': {
    title: 'Retroreflectometer Calibration & Service (ASTM E1710 / EN 1436) | PTS',
    description:
      '30m optical geometry verification, RL & Qd reference block calibration, preventive maintenance, and spare parts for road marking and traffic sign retroreflectometers.',
  },
  '/products': {
    title: 'Products & Machine Spare Parts | Perfect Tech Solutions (PTS)',
    description:
      'Precision road marking retroreflectometers, FWD Data Processing Software, and genuine/replacement spare parts for NSV, FWD/HWD, MBIU, and retroreflectometers.',
  },
  '/contact': {
    title: 'Contact & 24/7 Field Dispatch Desk | Perfect Tech Solutions (PTS)',
    description:
      'Submit a diagnostic support ticket, order spare parts, or reach PTS 24/7 technical support via WhatsApp (+91 77330 00834) or services@perfecttechsolutions.in.',
  },
  '/privacy': {
    title: 'Privacy Policy | Perfect Tech Solutions (PTS)',
    description: 'Privacy Policy and data protection practices for Perfect Tech Solutions (PTS).',
  },
  '/terms': {
    title: 'Terms of Service | Perfect Tech Solutions (PTS)',
    description: 'Terms of Service, engineering standards, and service level agreements for Perfect Tech Solutions (PTS).',
  },
};

function setMetaTag(selector, attrName, attrValue, content) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setCanonical(href) {
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export default function SeoManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    const normalizedPath =
      pathname === '/index.html'
        ? '/'
        : pathname.endsWith('.html')
          ? pathname.slice(0, -5)
          : pathname;

    const meta = ROUTE_META[normalizedPath];
    const isNotFound = !meta;
    const title = meta?.title || 'Page Not Found | Perfect Tech Solutions (PTS)';
    const description =
      meta?.description ||
      'Requested page not found on Perfect Tech Solutions (PTS). Browse NSV, FWD, MBIU, retroreflectometer services, and spare parts.';
    const canonicalUrl = `${SITE_URL}${normalizedPath === '/' ? '/' : normalizedPath}`;

    document.title = title;
    setCanonical(canonicalUrl);
    setMetaTag('meta[name="description"]', 'name', 'description', description);
    setMetaTag(
      'meta[name="robots"]',
      'name',
      'robots',
      isNotFound ? 'noindex, follow' : 'index, follow, max-image-preview:large'
    );

    // Open Graph
    setMetaTag('meta[property="og:title"]', 'property', 'og:title', title);
    setMetaTag('meta[property="og:description"]', 'property', 'og:description', description);
    setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    setMetaTag('meta[property="og:image"]', 'property', 'og:image', DEFAULT_IMAGE);

    // Twitter
    setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', description);
    setMetaTag('meta[name="twitter:image"]', 'name', 'twitter:image', DEFAULT_IMAGE);
  }, [pathname]);

  return null;
}
