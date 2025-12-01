import { Injectable } from '@angular/core';

export interface Project {
  id: number;
  title: string;
  description: string;
  tags: string[];
  link: string;
  image: string; // Placeholder image URL
}

export interface Experience {
  id: number;
  role: string;
  company: string;
  period: string;
  description: string[];
}

@Injectable({
  providedIn: 'root',
})
export class DataService {
  
  constructor() { }

  getProfile() {
    return {
      name: "Alex Dev",
      role: "Senior Full Stack Developer",
      tagline: "Building digital experiences that matter.",
      about: "I'm a passionate developer with over 5 years of experience in building scalable web applications. I specialize in the JavaScript ecosystem, particularly Angular and Node.js. I love solving complex problems and creating intuitive user interfaces.",
      email: "alex@example.com",
      github: "https://github.com",
      linkedin: "https://linkedin.com",
      resumeLink: "/assets/resume.pdf" // Placeholder
    };
  }

  getProjects(): Project[] {
    return [
      {
        id: 1,
        title: "E-Commerce Dashboard",
        description: "A comprehensive analytics dashboard for online retailers, featuring real-time data visualization and inventory management.",
        tags: ["Angular", "D3.js", "Node.js"],
        link: "#",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop"
      },
      {
        id: 2,
        title: "Task Management App",
        description: "A collaborative task management tool with drag-and-drop kanban boards and team chat integration.",
        tags: ["Angular", "Firebase", "Tailwind"],
        link: "#",
        image: "https://images.unsplash.com/photo-1540350394557-8d14678e7f91?q=80&w=2032&auto=format&fit=crop"
      },
      {
        id: 3,
        title: "AI Content Generator",
        description: "An AI-powered application that helps creators generate blog posts and social media content using GPT-4.",
        tags: ["Angular", "OpenAI API", "NestJS"],
        link: "#",
        image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=2070&auto=format&fit=crop"
      },
      {
        id: 4,
        title: "Finance Tracker",
        description: "Personal finance application with budget planning, expense tracking, and investment portfolio analysis.",
        tags: ["Angular", "RxJS", "Chart.js"],
        link: "#",
        image: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?q=80&w=2070&auto=format&fit=crop"
      }
    ];
  }

  getExperience(): Experience[] {
    return [
      {
        id: 1,
        role: "Senior Frontend Engineer",
        company: "Tech Solutions Inc.",
        period: "2022 - Present",
        description: [
          "Led the migration of a legacy monolith to a micro-frontend architecture using Angular.",
          "Improved application performance by 40% through lazy loading and state management optimization.",
          "Mentored junior developers and established code quality standards."
        ]
      },
      {
        id: 2,
        role: "Full Stack Developer",
        company: "Digital Innovations",
        period: "2019 - 2022",
        description: [
          "Developed and maintained multiple client-facing web applications using the MEAN stack.",
          "Implemented real-time features using WebSockets for a collaboration platform.",
          "Collaborated with UX designers to implement pixel-perfect responsive designs."
        ]
      },
      {
        id: 3,
        role: "Junior Web Developer",
        company: "Creative Agency",
        period: "2018 - 2019",
        description: [
          "Built responsive landing pages and marketing sites for various clients.",
          "Assisted in backend API development using Node.js and Express.",
          "Participated in agile development cycles and daily stand-ups."
        ]
      }
    ];
  }
}
