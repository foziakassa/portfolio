'use client';

import { motion } from "framer-motion";
import ProjectLayout from "./ProjectLayout";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3,
      delayChildren: 1.5,
    },
  },
};

// Production work first, then personal projects.
// Descriptions are factual: role, what the product does, stack, and a real link.
// No invented users, downloads, or results.
const mockData = {
  data: [
    {
      id: 12,
      title: "Tina Verify",
      description: "Built the Tina Verify mobile app at Zulu Tech, and worked on the Tina, iCare and Zemen service dashboards.",
      technologyUsed: "Flutter, React.js",
      link: "https://play.google.com/store/apps/details?id=com.tina.verify",
      from: "2026-06-01",
    },
    {
      id: 1,
      title: "EmeBet",
      description: "Contributed to the EmeBet job-matching mobile app and admin dashboard at Vintage Technologies. Mobile developer, including Ethiopia National ID integration, WebViews, and payment integration.",
      technologyUsed: "Flutter, React.js",
      link: "https://play.google.com/store/apps/details?id=com.vintechplc.emebet",
      from: "2025-08-20",
    },
    {
      id: 2,
      title: "Linq Transport",
      description: "Built the Linq driver app and dashboards for drivers, admins and transport companies at Vintage Technologies, including background driver location tracking on Android and iOS.",
      technologyUsed: "Flutter, React.js",
      link: "https://play.google.com/store/apps/details?id=co.linqsolutions.driver",
      from: "2025-08-20",
    },
    {
      id: 3,
      title: "Kabba Transport",
      description: "Built the Kabba passenger app and administrative dashboard at Vintage Technologies for a real-world transport platform.",
      technologyUsed: "Flutter, React.js",
      link: "https://play.google.com/store/apps/dev?id=4921124017528912905",
      from: "2025-08-20",
    },
    {
      id: 4,
      title: "TuteApp",
      description: "Contributed to TuteApp, an educational social media app at Vintage Technologies, with real-time chat, deep linking and Firebase push notifications.",
      technologyUsed: "Flutter",
      link: "https://play.google.com/store/apps/details?id=com.vintechplc.tuteapp",
      from: "2025-08-20",
    },
    {
      id: 13,
      title: "Maraki",
      description: "Contributed to the Maraki dating app at Vintage Technologies.",
      technologyUsed: "Flutter",
      link: "https://play.google.com/store/apps/details?id=com.vintechplc.mymatch",
      from: "2025-08-20",
    },
    {
      id: 5,
      title: "Commercial Website",
      description: "A commercial website for a local business to showcase their products and services.",
      technologyUsed: "Next.js, Node.js",
      link: "https://commercial-advertisement-web.vercel.app/",
      from: "2025-09-10",
    },
    {
      id: 6,
      title: "LWIE",
      description: "A web-based platform to swap and sell what you have for what you need, with listings, search filters and user interaction.",
      technologyUsed: "Next.js, Node.js",
      link: "https://lwie-platform-foziakassas-projects.vercel.app/",
      from: "2024-03-10",
    },
    {
      id: 7,
      title: "LWIE Dashboard",
      description: "A user-friendly dashboard to manage and track swaps, sales, charity and advertisements on LWIE.",
      technologyUsed: "Next.js, Node.js",
      link: "https://lwiedashboard.vercel.app/login",
      from: "2024-01-01",
    },
    {
      id: 8,
      title: "EMASW",
      description: "A multilingual web application for electronics maintenance and sales, in Amharic, Tigrigna, Afaan Oromo and Somali.",
      technologyUsed: "Next.js, Node.js, i18n",
      link: "https://github.com/foziakassa/electronics-maintainance-andsala-website.git",
      from: "2024-01-01",
    },
    {
      id: 9,
      title: "Developer Portfolio",
      description: "Professional developer portfolio template.",
      technologyUsed: "Next.js, TypeScript",
      link: "https://portio-foziakassas-projects.vercel.app/",
      from: "2024-01-01",
    },
    {
      id: 10,
      title: "Ethiopian Calendar",
      description: "Mobile app for the Ethiopian calendar, with date conversion, holidays and event reminders.",
      technologyUsed: "Flutter",
      link: "https://github.com/foziakassa/ethiopian-calander.git",
      from: "2024-01-01",
    },
    {
      id: 11,
      title: "Employee Management",
      description: "A web-based hierarchical tree view for an employee management system.",
      technologyUsed: "Angular",
      link: "https://github.com/foziakassa/hierarchical-tree-view.git",
      from: "2024-01-01",
    },
  ],
};

const ProjectList = () => {
  const data = mockData;

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="w-full max-w-auto xl:max-w-4xl px-4 mx-auto lg:px-16 space-y-6 md:space-y-8 flex flex-col items-center"
    >
      {data.data.map((item, index) => (
        <ProjectLayout ProductData={item} key={index} />
      ))}
    </motion.div>
  );
};

export default ProjectList;
