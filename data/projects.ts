//This is the only file wecan edit to add projects.

export type Project = {
  title: string;
  category: string;
  date: string; // YYYY-MM
  description: string;
  images: string[];
  features: string[];
  tech: string[];
  concepts: string[];
  live?: string;
  code?: string;
};

export const projects: Project[] = [
  {
    title: "MLBB-frontend",
    category: "Frontend",
    date: "2026-12",
    description:
      "Developed a Mobile Legends-themed website as a practical project to strengthen my frontend development skills. Through this project, I practiced and improved my knowledge of HTML, CSS, and JavaScript while exploring interactive web design, animations, and responsive layouts.",
    images: [
      "/projects/ml_project1.png",
      "/projects/ml_project2.png",
      "/projects/ml_project3.png",
      "/projects/ml_project4.png",
      "/projects/ml_project5.png",
    ],
    features: [
      "Responsive layout",
      "Scroll animations",
      "Background video",
      "Background images",
      "Visibility based interaction",
    ],
    tech: ["CSS", "HTML", "JavaScript"],
    concepts: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Flexbox",
      "CSS Grid",
      "Transitions",
      "Transforms",
      "DOM Manipulation",
      "Event Handling",
      "Responsive Design",
      "Parallax Scrolling",
      "Animations",
    ],
    live: "https://project-deployment-563514.netlify.app/",
    code: "https://github.com/prasuna-99/MLBB_project",
  },

  {
    title: "Product Genius",
    category: "Full Stack",
    date: "2026-1",
    description:
      "A collaborative BIT project focused on building a data-driven e-commerce product recommendation system. Through this project, I am gaining practical exposure to backend development, database management, authentication, and data mining techniques. It is helping me explore how recommendation systems work by applying Association Rule Mining and the Apriori algorithm to customer transaction data.",
    images: [
      "/projects/product_genius1.png",
      "/projects/product_genius2.png",
      "/projects/product_genius3.png",
      "/projects/product_genius4.png",
      "/projects/product_genius5.png",
      "/projects/product_genius6.png",
      "/projects/product_genius7.png",
      "/projects/product_genius8.png",
      "/projects/product_genius9.png",
    ],
    features: [
      "Personalized product recommendations",
      "Association-based recommendations",
      "User authentication",
      "Role-based access control",
      "Product and transaction management",
    ],

    tech: [
      "React",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Prisma",
      "JWT",
      "JavaScript",
    ],

    concepts: [
      "REST API development",
      "Database management",
      "Password hashing (bcrypt)",
      "JWT authentication",
      "Association Rule Mining",
      "Apriori algorithm",
      "Frequent itemsets",
      "Recommendation systems",
    ],
    code: "https://github.com/prasuna-99/ProductGenius",
  },

  {
    title: "Child_Enrollment",
    category: "Frontend",
    date: "2026-12",
    description:
      "Built a responsive school enrollment website using React and Tailwind CSS to put my frontend development knowledge into practice. Through this project, I strengthened my understanding of component-based development, reusable components, state management, routing, and form handling.",
    images: [
      "/projects/child-enrollment1.png",
      "/projects/child-enrollment2.png",
      "/projects/child-enrollment3.png",
      "/projects/child-enrollment4.png",
    ],
    features: [
      "Responsive layout",
      "Mobile-friendly navigation",
      "Multi-page navigation",
      "Contact form",
      "Form validation",
      "Interactive UI",
    ],

    tech: ["React", "JavaScript", "Tailwind CSS", "React Router"],

    concepts: [
      "Component reuse",
      "Props",
      "State management (useState)",
      "React Hooks",
      "Custom Hooks",
      "Event handling",
      "Form handling",
      "Responsive design",
    ],
    live: "https://child-enrollment-rlcid43hg-charlie-1680.vercel.app/",
    code: "https://github.com/prasuna-99/child_enrollment",
  },
  {
    title: "Interactive Developer Portfolio",
    category: "Frontend",
    date: "2026-12",
    description:
      "A responsive portfolio that presents my projects, skills and certificates with interactive animations and a 3D ID card. Content is kept in data files so it is easy to update and reuse.",
    images: [
      "/projects/portfolio1.png",
      "/projects/portfolio3.png",
      "/projects/portfolio4.png",
    ],
    features: [
      "Loading screen and staggered hero animation",
      "Project filtering, sorting and image sliders",
      "Scroll-driven horizontal project showcase",
      "3D certificate gallery with detail popups",
      "Draggable 3D ID card",
      "Contact form with a tear-off ticket effect",
      "Responsive layout for mobile and desktop",
      
    ],
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Three.js",
      "React Three Fiber",
      "Formspree",
    ],
    concepts: [
      "Component-based design",
      "React hooks and state management",
      "Responsive design",
      "CSS and scroll animations",
      "Canvas and 3D rendering",
      "Form handling",
      

    ],
    live: "https://my-portfolio-rho-ruddy-13.vercel.app/",
    code: "https://github.com/prasuna-99/Portfolio",
  },

  // Copy the block above to add another project
];
