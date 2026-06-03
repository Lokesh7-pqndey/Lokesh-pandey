/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  tech: string[];
  metrics: { label: string; value: string }[];
  keyFindings: string[];
  mockDataSummary?: string;
  githubUrl?: string;
  demoUrl?: string;
}

export interface SkillCategory {
  title: string;
  color: string;
  skills: { name: string; level: number; info?: string }[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  highlights: string[];
  skillsApplied: string[];
  domainGained?: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  details: string;
}

export interface CertificationItem {
  name: string;
  issuer: string;
  date: string;
  credentialId?: string;
}
