export type TabId = "home" | "projects" | "experience" | "about";

export const TABS: { id: TabId; label: string }[] = [
  { id: "home", label: "Home" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "about", label: "About" },
];
