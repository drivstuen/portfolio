export type Experience = {
  program: string;
  organization: string;
  startDate: string;
  endDate?: string;
  present?: boolean;
  detail: string;
};

export type StackExperience = {
  label: string;
  items: string[];
};
