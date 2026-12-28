import next from "eslint-config-next/core-web-vitals";
import ts from "eslint-config-next/typescript";
export default [
  ...next,
  ...ts,
  { rules: { "@next/next/no-html-link-for-pages": "off", "@next/next/no-img-element": "off" } },
  {
    files: ["app/ielts/page.js"],
    rules: { "react-hooks/set-state-in-effect": "off", "react-hooks/purity": "off" },
  },
];
