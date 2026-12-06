export interface StaticClientLogo {
  id: string;
  name: string;
  /**
   * Paste your cloud logo image URL here (e.g. "https://res.cloudinary.com/.../logo.png").
   * If left empty (""), a clean text badge with the company name is displayed.
   */
  imageUrl: string;
  order: number;
}

export const CLIENT_LOGOS: StaticClientLogo[] = [
  { id: "1", name: "Company A", imageUrl: "", order: 1 },
  { id: "2", name: "Company B", imageUrl: "", order: 2 },
  { id: "3", name: "Company C", imageUrl: "", order: 3 },
  { id: "4", name: "Company D", imageUrl: "", order: 4 },
  { id: "5", name: "Company E", imageUrl: "", order: 5 },
  { id: "6", name: "Company F", imageUrl: "", order: 6 },
];
