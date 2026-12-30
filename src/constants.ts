import { Calendar, BookOpen, Users, MessageSquare, ExternalLink, Mail, MapPin, Clock } from "lucide-react";
import { scheduleData } from "./schedule";

export const courseData = {
  title: "Natural Language Processing",
  code: "CS 6120",
  university: "Northeastern University",
  college: "Khoury College of Computer Sciences",
  campus: "San Jose, CA",
  crn: "41663",
  time: "Mon 4:00-7:20pm",
  location: "San Jose Room 902",
  instructor: {
    name: "Karl Ni",
    slug: "karl-ni",
    email: "k.ni@northeastern.edu",
    officeHours: "Thu 8:30-9:30pm, Teams",
    officeHoursLink: "https://shorturl.at/qecQi",
    website: "http://karllab41.github.io",
    github: "https://github.com/kni-neu",
    instagram: "https://www.instagram.com/karl_el_fun",
    twitter: "https://twitter.com/verykarlovy",
    scholar: "https://scholar.google.com/citations?user=T1w7OIQAAAAJ",
    linkedin: "https://www.linkedin.com/in/karlni/",
    neu: "https://www.khoury.northeastern.edu/people/karl-ni/",
    image: "https://siliconvalley.northeastern.edu/wp-content/uploads/2024/10/Karl-Ni.jpg",
  },
  tagline: "A mix of first principles with heavy doses of software engineering in the project setting. Build and serve modern NLP applications leveraging ML, statistics, LLMs, and agents.",
  quote: "\"Language is the infinite use of finite means.\"\n  — Wilhelm von Humboldt",
  description: "This course in Natural Language Processing (NLP) is a mix of first principles and heavy doses of software engineering. The key objectives are two-fold: (1) teach fundamental concepts of NLP and (2) to provide extensive and practical hands-on modeling experience. Our language modeling curriculum will cover a variety of use cases, including but not limited to sentiment analysis, question / answer, summarization, translation, and more.",
  coreTopics: ["Topic Models", "Word/Sentence Embedding Models", "Deep Attention Models", "Large Language Models (LLMs)"],
  staff: [
    {
       name: "Vineeth Sakhamuru",
       slug: "vineeth-sakhamuru",
       email: "sakhamuru.v@northeastern.edu",
       role: "Teaching Assistant",
       officeHours: "Mon 10:00am-12:00pm, Teams",
       officeHoursLink: "https://teams.microsoft.com/meet/232038331985800?p=SYV0TnKXDtxEUuvRgL",
       image: "/images/vineeth.jpeg",
       linkedin: "https://www.linkedin.com/in/vineeth-sakhamuru/",
       github: "https://github.com/vineeth-sakhamuru"
    },
    {
       name: "Zhengqi Hou",
       slug: "zhengqi-hou",
       email: "hou.zhengq@northeastern.edu",
       role: "Teaching Assistant",
       officeHours: "Wed 12:30-2:30pm, Teams",
       officeHoursLink: "https://teams.microsoft.com/meet/254020110120849?p=c0OGY2TlOUIzkpPBwP",
       image: "/images/zhengqi.jpg",
       linkedin: "https://www.linkedin.com/in/fr3dh/",
       github: "https://github.com/fr3dh"
    }
  ],
  announcements: [
    {
      date: "2027-01-18",
      title: "Welcome to Spring 2027!",
      content: "Natural Language Processing — Spring 2027. Looking forward to the semester!"
    }
  ],
  readingGroupSheet: "https://docs.google.com/spreadsheets/d/13oCJbupV-w0JiQEa3pe2v1f6FgITj5iaw3Musck0c80/preview",
  readingGroupSheetDirect: "https://docs.google.com/spreadsheets/d/13oCJbupV-w0JiQEa3pe2v1f6FgITj5iaw3Musck0c80",
  schedule: scheduleData,
  projects: [
    {
      title: "Project Proposal",
      description: "Submit a 2-page proposal outlining your chosen NLP application, dataset, and proposed architecture.",
      link: "/assignments/project-proposal",
      deadline: "Week 11",
      status: "Upcoming"
    },
    {
      title: "Final Project: Creative NLP Application",
      description: "Build and serve a functional NLP application using modern techniques (LLMs, RAG, Agents).",
      link: "/assignments/final-project",
      deadline: "Week 14",
      status: "Upcoming"
    }
  ]
};

// Assignment metadata derived from the schedule — the single source of truth.
// Regular homeworks sit on the week they are ASSIGNED (with `homeworkDue` / `due`
// giving the due date). Projects sit on the week they are DUE (released on the
// first lecture date by default). PDFs follow the hwN -> assignment-N.pdf convention.
export interface AssignmentMeta {
  released: string;
  due: string | null;
  pdf?: string;
}

const firstLectureDate =
  (scheduleData.find((w: any) => w.lecturingTopics) as any)?.date ?? scheduleData[0].date;

const projectPdf: Record<string, string> = {
  "project-proposal": "pdfs/project-proposal.pdf",
  "final-project": "pdfs/project-description.pdf",
};

const allGradedItems = scheduleData.flatMap((w: any) => {
  const items: Array<{ link: string; weekDate: string; due?: string; released?: string; pdf?: string }> = [];
  if (w.homework && w.homeworkLink) {
    items.push({
      link: w.homeworkLink,
      weekDate: w.date,
      due: w.homeworkDue,
      released: w.homeworkReleased,
      pdf: w.homeworkPdf,
    });
  }
  if (w.homeworks) {
    for (const hw of w.homeworks) {
      if (hw.link) {
        items.push({
          link: hw.link,
          weekDate: w.date,
          due: hw.due,
          released: hw.released,
          pdf: hw.pdf,
        });
      }
    }
  }
  return items;
});

export const assignmentMeta: Record<string, AssignmentMeta> = Object.fromEntries(
  allGradedItems.map((item) => {
    const id: string = item.link.split("/").pop()!;
    if (item.link.includes("project")) {
      return [
        id,
        {
          released: item.released ?? firstLectureDate,
          due: item.due ?? item.weekDate,
          pdf: item.pdf ?? projectPdf[id],
        },
      ];
    }
    return [
      id,
      {
        released: item.released ?? item.weekDate,
        due: item.due ?? null,
        pdf: item.pdf ?? (/^hw\d+$/.test(id) ? `pdfs/assignment-${id.slice(2)}.pdf` : undefined),
      },
    ];
  })
);
