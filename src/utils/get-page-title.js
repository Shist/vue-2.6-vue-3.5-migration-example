import defaultSettings from "@/settings";

const title = defaultSettings.title || "Vue 3 Admin Template";

export default function getPageTitle(pageTitle) {
  if (pageTitle) {
    return `${pageTitle} - ${title}`;
  }
  return `${title}`;
}
