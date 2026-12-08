export type CaseStudy = {
  id: string; // used in the link: haanna.com/#case-<id>
  title: string;
  file: string; // landscape PDF inside public/, e.g. "/cases/visionx.pdf"
};

// The section and its menu link stay hidden while this list is empty.
// Example:
// { id: "visionx", title: "VisionX CXR-CAD", file: "/cases/visionx.pdf" },
export const cases: CaseStudy[] = [
  { id: "visionx", title: "VisionX CXR-CAD", file: "/cases/visionx.pdf" },
];
