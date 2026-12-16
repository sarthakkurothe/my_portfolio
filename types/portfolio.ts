export interface ProjectTech {
  tech: string;
}

export interface Project {
  id: number;
  title: string;
  content: string;
  imgurl: string;
  githubLink: string;
  deployedLink: string;
  tech: ProjectTech[];
}

export interface ExperienceItem {
  clogo: string;
  title: string;
  company: string;
  point1?: string;
  point2?: string;
  point3?: string;
  startDate: string;
  endDate: string;
}
