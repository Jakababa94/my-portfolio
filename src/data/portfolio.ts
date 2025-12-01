import { Code2, Database, Globe, Layout, Server } from "lucide-react";

export const portfolioData = {
    personal: {
        name: "Job Onyango",
        title: "Full Stack MERN Developer",
        email: "jobotieno06@gmail.com",
        location: "Nairobi, Kenya",
        bio: "Passionate full-stack developer with expertise in the MERN stack. I build scalable, high-performance web applications with modern technologies. Focused on creating intuitive user experiences and robust backend systems.",
        social: {
            github: "https://github.com/Jakababa94",
            linkedin: "https://www.linkedin.com/in/onyango-job/",
            twitter: "https://twitter.com/JobAntoney",
        },
    },
    skills: [
        { name: "React", icon: Code2, level: 90 },
        { name: "Node.js", icon: Server, level: 85 },
        { name: "MongoDB", icon: Database, level: 80 },
        { name: "Express", icon: Globe, level: 85 },
        { name: "TypeScript", icon: Code2, level: 75 },
        { name: "Tailwind CSS", icon: Layout, level: 95 },
    ],
    projects: [
        {
            title: "E-Commerce Platform",
            description: "A full-featured e-commerce platform with cart, checkout, and admin dashboard.",
            tech: ["React", "Node.js", "MongoDB", "Redux"],
            github: "#",
            demo: "#",
            image: "https://images.unsplash.com/photo-1557821552-17105176677c?w=800&q=80",
        },
        {
            title: "Task Management App",
            description: "Real-time task management application with drag-and-drop interface.",
            tech: ["React", "Firebase", "Tailwind"],
            github: "#",
            demo: "#",
            image: "https://images.unsplash.com/photo-1540350394557-8d14678e7f91?w=800&q=80",
        },
        {
            title: "Social Media Dashboard",
            description: "Analytics dashboard for social media accounts with data visualization.",
            tech: ["Next.js", "Chart.js", "Prisma"],
            github: "#",
            demo: "#",
            image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
        },
    ],
};
