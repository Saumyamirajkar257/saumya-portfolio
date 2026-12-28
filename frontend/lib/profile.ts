export const email = "saumyamir25@gmail.com";
export const resume = "/resume/Saumya_Mirajkar_Resume.pdf";
export const github = "https://github.com/Saumyamirajkar257";
export const education =
  "Diploma in Computer Engineering & IoT at Cusrow Wadia Institute of Technology, Pune · 2023 – Present";
export const internship = "Web Development Intern at Big Bang Tech Solutions Pvt. Ltd., Pune";
export const dates = "May – September 2026";
export const contribution =
  "I worked with designers and developers on web and mobile features. On AutoInvoice, I contributed to the React invoice editor and PDF workflow. I researched implementation options, helped plan tasks and tested features with the team.";
export const disciplines: [string, string[]][] = [
  ["Frontend engineering", ["React", "JavaScript", "HTML", "CSS", "TypeScript"]],
  ["Backend engineering", ["Node.js", "Express", "jsPDF"]],
  ["Cloud & data", ["Firebase", "IndexedDB", "Service worker", "Cloudflare Pages"]],
  ["Embedded systems & IoT", ["C", "C++", "Arduino", "Sensors"]],
  ["Applied AI & automation", ["Python", "AI coursework"]],
];
export const skills = disciplines.flatMap((d) => d[1]).filter((name) => name !== "AI coursework");
export const school = "SSC · S S Ajmera High School · 2023";
export const menu = [
  ["Work", "projects"],
  ["About", "about"],
  ["Experience", "experience"],
  ["Contact", "contact"],
] as const;
