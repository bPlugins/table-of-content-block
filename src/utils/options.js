import { __ } from "@wordpress/i18n";
export const themes = [
  { label: __("Default", "table-of-content-block"), value: "default" },
  // { label: "Slide", value: "slide" },
  { label: __("Timeline", "table-of-content-block"), value: "timeline" },
  { label: __("List", "table-of-content-block"), value: "list" },
];

export const htmlTags = [
  { label: "H1", value: "h1" },
  { label: "H2", value: "h2" },
  { label: "H3", value: "h3" },
  { label: "H4", value: "h4" },
  { label: "H5", value: "h5" },
  { label: "H6", value: "h6" },
  { label: "div", value: "div" },
];


export const markups = [
  { label: __("Numbers", "table-of-content-block"), value: "decimal" },
  { label: __("Bullets", "table-of-content-block"), value: "disc" },
];

export const colorOptions = [
  { name: "Orange", color: "#F57C00" },
  { name: "Purple", color: "#9C27B0" },
  { name: "Gray", color: "#9E9E9E" },
  { name: "Cyan", color: "#00BCD4" },
  { name: "Pink", color: "#E91E63" },
  { name: "Lime", color: "#CDDC39" },
  { name: "Brown", color: "#795548" },
];

export const generalStyleTabs = [
  { name: "general", title: __("General", "table-of-content-block") },
  { name: "style", title: __("Style", "table-of-content-block") },
  {name:"advanced", title:__("Advanced", "table-of-content-block")}
];
