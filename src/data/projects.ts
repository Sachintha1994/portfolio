export const projects: {
  title: string;
  description: string;
  tags: string[];
  github: string;
  download?: string;
  repo: { owner: string; name: string };
}[] = [
  {
    title: "PerfMon",
    description:
      "A live performance monitor and benchmark desktop app for Windows featuring real-time CPU, memory, disk, network, battery, and temperature dashboards, hardware health & throttling detection, local AI diagnostics with Ollama, and 4 customizable themes.",
    tags: ["Python", "JavaScript", "Desktop App", "Windows"],
    github: "https://github.com/Sachintha1994/perfmon",
    download: "https://github.com/Sachintha1994/perfmon/releases/latest",
    repo: { owner: "Sachintha1994", name: "perfmon" },
  },
  {
    title: "Working Time Application Backend",
    description: "A Spring Boot backend for tracking employee working hours, managing schedules, and generating reports. Features JWT authentication and role-based access.",
    tags: ["Java", "Spring Boot"],
    github: "https://github.com/Sachintha1994/Working-time-application-Backend",
    repo: { owner: "Sachintha1994", name: "Working-time-application-Backend" },
  },
  {
    title: "User Management Backend",
    description: "A RESTful API built with Java and Spring Boot for managing users, roles, and permissions. Features CRUD operations and JWT-based authentication.",
    tags: ["Java", "Spring Boot"],
    github: "https://github.com/Sachintha1994/User-Management-Backend",
    repo: { owner: "Sachintha1994", name: "User-Management-Backend" },
  },
  {
    title: "Point of Sale System",
    description: "A Java-based POS system for retail operations including product management, sales transactions, cart management, and daily reports.",
    tags: ["Java"],
    github: "https://github.com/Sachintha1994/POS",
    repo: { owner: "Sachintha1994", name: "POS" },
  },
  {
    title: "Book Store Management",
    description: "A Python application for managing a bookstore inventory, including CRUD operations for books, authors, and categories.",
    tags: ["Python"],
    github: "https://github.com/Sachintha1994/book-store-management",
    repo: { owner: "Sachintha1994", name: "book-store-management" },
  },
  {
    title: "Riyasewana Scraper",
    description: "A Python web scraper for the Riyasewana vehicle marketplace to extract and analyze vehicle listings, prices, and trends.",
    tags: ["Python"],
    github: "https://github.com/Sachintha1994/riyasewana-scraper",
    repo: { owner: "Sachintha1994", name: "riyasewana-scraper" },
  },
  {
    title: "DevOps Automation",
    description: "A collection of DevOps automation scripts and configurations for CI/CD pipelines, infrastructure management, and deployment workflows.",
    tags: ["Java", "DevOps"],
    github: "https://github.com/Sachintha1994/devops-automation",
    repo: { owner: "Sachintha1994", name: "devops-automation" },
  },
  {
    title: "Monitoring Demo",
    description: "A Spring Boot application demonstrating application monitoring with Prometheus and Grafana, including metrics collection and dashboard visualization.",
    tags: ["Java", "Spring Boot", "DevOps"],
    github: "https://github.com/Sachintha1994/monitoring-demo",
    repo: { owner: "Sachintha1994", name: "monitoring-demo" },
  },
  {
    title: "Maven Project",
    description: "A foundational Java project using Maven build system, demonstrating dependency management, project structure, and build lifecycle.",
    tags: ["Java"],
    github: "https://github.com/Sachintha1994/mavenproject1",
    repo: { owner: "Sachintha1994", name: "mavenproject1" },
  },
];