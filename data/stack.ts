export interface StackItem {
  name: string;
  devicon: string;
}

export interface StackCategory {
  category: string;
  items: StackItem[];
}

export const stackData: StackCategory[] = [
  {
    category: "Frontend",
    items: [
      { name: "React", devicon: "devicon-react-original colored" },
      { name: "Next.js", devicon: "devicon-nextjs-plain" },
      { name: "TypeScript", devicon: "devicon-typescript-plain colored" },
      { name: "Tailwind CSS", devicon: "devicon-tailwindcss-original colored" },
    ],
  },
  {
    category: "Backend",
    items: [
      { name: "Node.js", devicon: "devicon-nodejs-plain colored" },
      { name: "Express", devicon: "devicon-express-original" },
      { name: "Spring Boot", devicon: "devicon-spring-plain colored" },
      { name: "Java", devicon: "devicon-java-plain colored" },
    ],
  },
  {
    category: "Database",
    items: [
      { name: "PostgreSQL", devicon: "devicon-postgresql-plain colored" },
      { name: "MySQL", devicon: "devicon-mysql-original colored" },
      { name: "Supabase", devicon: "devicon-supabase-plain colored" },
      { name: "MongoDB", devicon: "devicon-mongodb-plain colored" },
    ],
  },
  {
    category: "Tools",
    items: [
      { name: "Git", devicon: "devicon-git-plain colored" },
      { name: "Docker", devicon: "devicon-docker-plain colored" },
    ],
  },
];
