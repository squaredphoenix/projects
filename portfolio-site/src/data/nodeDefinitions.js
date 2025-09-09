// Frontend Development Nodes
export const FRONTEND_NODES = {
    Frontend: {
        id: "frontend",
        label: "Frontend Development",
        position: { x: 0, y: 0 },
        color: "#1a73e8",
        connectsTo: ["html"],
        source: "bottom",
        target: "top",
    },

    HTML: {
        id: "html",
        label: "HTML",
        position: { x: 0, y: 100 },
        color: "#e8710a",
        connectsTo: ["css"],
        source: "bottom",
        target: "top",
    },

    CSS: {
        id: "css",
        label: "CSS",
        position: { x: 0, y: 200 },
        color: "#e84393",
        connectsTo: ["javascript", "Bootstrap", "Responsive Design"],
        source: "right",
        target: "top",
    },

    JavaScript: {
        id: "javascript",
        label: "JavaScript",
        position: { x: 200, y: 200 },
        color: "#009688",
        connectsTo: ["react", "jQuery", "Handlebars"],
        source: "right",
        target: "left",
    },

    Bootstrap: {
        id: "Bootstrap",
        label: "Bootstrap",
        position: { x: 200, y: 100 },
        color: "#009688",
        connectsTo: [],
        source: "right",
        target: "left",
    },

    "Responsive Design": {
        id: "Responsive Design",
        label: "Responsive Design",
        position: { x: 200, y: 0 },
        color: "#009688",
        connectsTo: [],
        source: "right",
        target: "left",
    },

    React: {
        id: "react",
        label: "React",
        position: { x: 400, y: 200 },
        color: "#1a73e8",
        connectsTo: ["ReactFlow", "React-Bootstrap"],
        source: "right",
        target: "left",
    },

    Handlebars: {
        id: "Handlebars",
        label: "Handlebars",
        position: { x: 400, y: 100 },
        color: "#1a73e8",
        connectsTo: [],
        source: "right",
        target: "left",
    },

    jQuery: {
        id: "jQuery",
        label: "jQuery",
        position: { x: 400, y: 0 },
        color: "#1a73e8",
        connectsTo: [],
        source: "right",
        target: "left",
    },

    "React-Bootstrap": {
        id: "React-Bootstrap",
        label: "React-Bootstrap",
        position: { x: 600, y: 0 },
        color: "#1a73e8",
        connectsTo: [],
        source: "right",
        target: "left",
    },

    ReactFlow: {
        id: "ReactFlow",
        label: "ReactFlow",
        position: { x: 600, y: 200 },
        color: "#1a73e8",
        connectsTo: [],
        source: "right",
        target: "left",
    },
};

// Backend Development Nodes
export const BACKEND_NODES = {
    Backend: {
        id: "backend",
        label: "Backend Development",
        position: { x: 0, y: 0 },
        color: "#e8710a",
        connectsTo: ["ASPNET", "nodejs", "PHP"],
        source: "right",
        target: "left",
    },

    NodeJS: {
        id: "nodejs",
        label: "Node.js",
        position: { x: 200, y: 100 },
        color: "#e84393",
        connectsTo: ["express"],
        source: "right",
        target: "left",
    },

    ASPNET: {
        id: "ASPNET",
        label: "ASP.NET",
        position: { x: 200, y: -100 },
        color: "#e84393",
        connectsTo: ["databases"],
        source: "right",
        target: "left",
    },

    PHP: {
        id: "PHP",
        label: "PHP",
        position: { x: 200, y: 0 },
        color: "#e84393",
        connectsTo: ["databases"],
        source: "right",
        target: "left",
        category: "Backend",
    },

    Express: {
        id: "express",
        label: "Express.js",
        position: { x: 400, y: 100 },
        color: "#009688",
        connectsTo: ["databases", "RESTAPIs"],
        source: "right",
        target: "left",
    },

    Databases: {
        id: "databases",
        label: "Databases",
        position: { x: 600, y: -50 },
        color: "#1a73e8",
        connectsTo: ["mongodb", "Cloud&DevOps", "Oracle", "MySQL", "MicrosoftSQL"],
        source: "right",
        target: "left",
    },

    RESTAPIs: {
        id: "RESTAPIs",
        label: "RESTAPIs",
        position: { x: 600, y: 50 },
        color: "#1a73e8",
        connectsTo: [],
        source: "right",
        target: "left",
    },
};

// Database Nodes
// export const DATABASE_NODES = {
//     Databases: {
//         id: "databases",
//         label: "Databases",
//         position: { x: 0, y: 0 },
//         color: "#1a73e8",
//         connectsTo: ["mongodb", "Oracle", "MySQL", "MicrosoftSQL", "postgresql"],
//         source: "right",
//         target: "left",
//     },

//     PostgreSQL: {
//         id: "postgresql",
//         label: "PostgreSQL",
//         position: { x: 200, y: 50 },
//         color: "#336791",
//         connectsTo: ["SQL"],
//         source: "right",
//         target: "top",
//     },

//     MongoDB: {
//         id: "mongodb",
//         label: "MongoDB",
//         position: { x: 200, y: -50 },
//         color: "#e84393",
//         connectsTo: [],
//         source: "right",
//         target: "bottom",
//     },

//     Oracle: {
//         id: "Oracle",
//         label: "Oracle",
//         position: { x: 400, y: 50 },
//         color: "#e84393",
//         connectsTo: [],
//         source: "right",
//         target: "top",
//     },

//     MySQL: {
//         id: "MySQL",
//         label: "MySQL",
//         position: { x: 400, y: -50 },
//         color: "#e84393",
//         connectsTo: [],
//         source: "right",
//         target: "bottom",
//     },

//     MicrosoftSQL: {
//         id: "MicrosoftSQL",
//         label: "Microsoft SQL",
//         position: { x: 600, y: -50 },
//         color: "#e84393",
//         connectsTo: [],
//         source: "right",
//         target: "bottom",
//     },

//     "Cloud&DevOps": {
//         id: "Cloud&DevOps",
//         label: "Cloud & DevOps",
//         position: { x: 0, y: 200 },
//         color: "#e84393",
//         connectsTo: ["AmazonWebServices", "MicrosoftAzure", "Firebase", "Git", "GitHubActions", "Docker", "CI/CD"],
//         source: "right",
//         target: "left",
//     },

//     AmazonWebServices: {
//         id: "AmazonWebServices",
//         label: "Amazon Web Services",
//         position: { x: 200, y: 150 },
//         color: "#e84393",
//         connectsTo: [],
//         source: "right",
//         target: "bottom",
//     },

//     MicrosoftAzure: {
//         id: "MicrosoftAzure",
//         label: "Microsoft Azure",
//         position: { x: 200, y: 250 },
//         color: "#e84393",
//         connectsTo: [],
//         source: "right",
//         target: "top",
//     },

//     Firebase: {
//         id: "Firebase",
//         label: "Firebase",
//         position: { x: 400, y: 150 },
//         color: "#e84393",
//         connectsTo: [],
//         source: "right",
//         target: "bottom",
//     },

//     Git: {
//         id: "Git",
//         label: "Git",
//         position: { x: 400, y: 250 },
//         color: "#e84393",
//         connectsTo: [],
//         source: "right",
//         target: "top",
//     },

//     GitHubActions: {
//         id: "GitHubActions",
//         label: "GitHubActions",
//         position: { x: 600, y: 150 },
//         color: "#e84393",
//         connectsTo: [],
//         source: "right",
//         target: "bottom",
//     },

//     Docker: {
//         id: "Docker",
//         label: "Docker",
//         position: { x: 600, y: 250 },
//         color: "#e84393",
//         connectsTo: [],
//         source: "right",
//         target: "top",
//     },

//     "CI/CD": {
//         id: "CI/CD",
//         label: "CI/CD",
//         position: { x: 800, y: 150 },
//         color: "#e84393",
//         connectsTo: [],
//         source: "right",
//         target: "bottom",
//     },
// };

// Infrastructure Nodes
export const INFRASTRUCTURE_NODES = {
    Infrastructure: {
        id: "infrastructure",
        label: "Infrastructure",
        position: { x: -200, y: 100 },
        color: "#27ae60", // green/teal to differentiate
        connectsTo: ["databases", "Cloud&DevOps"],
        source: "right",
        target: "left",
    },

    Databases: {
        id: "databases",
        label: "Databases",
        position: { x: 0, y: 0 },
        color: "#1a73e8",
        connectsTo: ["mongodb", "Oracle", "MySQL", "MicrosoftSQL", "postgresql"],
        source: "right",
        target: "left",
    },
    PostgreSQL: {
        id: "postgresql",
        label: "PostgreSQL",
        position: { x: 200, y: 50 },
        color: "#336791",
        connectsTo: ["SQL"],
        source: "right",
        target: "top",
    },
    MongoDB: {
        id: "mongodb",
        label: "MongoDB",
        position: { x: 200, y: -50 },
        color: "#e84393",
        connectsTo: [],
        source: "right",
        target: "bottom",
    },
    Oracle: {
        id: "Oracle",
        label: "Oracle",
        position: { x: 400, y: 50 },
        color: "#e84393",
        connectsTo: [],
        source: "right",
        target: "top",
    },
    MySQL: {
        id: "MySQL",
        label: "MySQL",
        position: { x: 400, y: -50 },
        color: "#e84393",
        connectsTo: [],
        source: "right",
        target: "bottom",
    },
    MicrosoftSQL: {
        id: "MicrosoftSQL",
        label: "Microsoft SQL",
        position: { x: 600, y: -50 },
        color: "#e84393",
        connectsTo: [],
        source: "right",
        target: "bottom",
    },
    "Cloud&DevOps": {
        id: "Cloud&DevOps",
        label: "Cloud & DevOps",
        position: { x: 0, y: 200 },
        color: "#e84393",
        connectsTo: ["AmazonWebServices", "MicrosoftAzure", "Firebase", "Git", "GitHubActions", "Docker", "CI/CD"],
        source: "right",
        target: "left",
    },
    AmazonWebServices: {
        id: "AmazonWebServices",
        label: "Amazon Web Services",
        position: { x: 200, y: 150 },
        color: "#e84393",
        connectsTo: [],
        source: "right",
        target: "bottom",
    },
    MicrosoftAzure: {
        id: "MicrosoftAzure",
        label: "Microsoft Azure",
        position: { x: 200, y: 250 },
        color: "#e84393",
        connectsTo: [],
        source: "right",
        target: "top",
    },
    Firebase: {
        id: "Firebase",
        label: "Firebase",
        position: { x: 400, y: 150 },
        color: "#e84393",
        connectsTo: [],
        source: "right",
        target: "bottom",
    },
    Git: {
        id: "Git",
        label: "Git",
        position: { x: 400, y: 250 },
        color: "#e84393",
        connectsTo: [],
        source: "right",
        target: "top",
    },
    GitHubActions: {
        id: "GitHubActions",
        label: "GitHubActions",
        position: { x: 600, y: 150 },
        color: "#e84393",
        connectsTo: [],
        source: "right",
        target: "bottom",
    },
    Docker: {
        id: "Docker",
        label: "Docker",
        position: { x: 600, y: 250 },
        color: "#e84393",
        connectsTo: [],
        source: "right",
        target: "top",
    },
    "CI/CD": {
        id: "CI/CD",
        label: "CI/CD",
        position: { x: 800, y: 150 },
        color: "#e84393",
        connectsTo: [],
        source: "right",
        target: "bottom",
    },
};

// Programming Languages Nodes
export const PROGRAMMING_NODES = {
    Programming: {
        id: "programming",
        label: "Programming Languages",
        position: { x: 0, y: 0 },
        color: "#009688",
        connectsTo: ["Python", "java", "csharp", "C++", "PHP", "R", "MIPS"],
        source: "right",
        target: "left",
    },

    "C++": {
        id: "C++",
        label: "C++",
        position: { x: 200, y: 0 },
        color: "#1a73e8",
        connectsTo: ["Make"],
        source: "right",
        target: "left",
    },

    Make: {
        id: "Make",
        label: "Make",
        position: { x: 400, y: 0 },
        color: "#1a73e8",
        connectsTo: [],
        source: "right",
        target: "left",
    },

    Java: {
        id: "java",
        label: "Java",
        position: { x: 200, y: 100 },
        color: "#e8710a",
        connectsTo: ["JavaAndroid"],
        source: "right",
        target: "left",
    },

    JavaAndroid: {
        id: "JavaAndroid",
        label: "Java Android",
        position: { x: 400, y: 100 },
        color: "#e8710a",
        connectsTo: [],
        source: "right",
        target: "left",
    },

    CSharp: {
        id: "csharp",
        label: "C#",
        position: { x: 200, y: -100 },
        color: "#e84393",
        connectsTo: ["Unity"],
        source: "right",
        target: "left",
    },

    Unity: {
        id: "Unity",
        label: "Unity",
        position: { x: 400, y: -100 },
        color: "#e84393",
        connectsTo: [],
        source: "right",
        target: "left",
    },

    Python: {
        id: "Python",
        label: "Python",
        position: { x: 200, y: -200 },
        color: "#e84393",
        connectsTo: [],
        source: "right",
        target: "left",
    },

    R: {
        id: "R",
        label: "R",
        position: { x: 200, y: 200 },
        color: "#e84393",
        connectsTo: [],
        source: "right",
        target: "left",
    },

    MIPS: {
        id: "MIPS",
        label: "MIPS",
        position: { x: 200, y: -300 },
        color: "#e84393",
        connectsTo: [],
        source: "right",
        target: "left",
    },
};

// Operating Systems Nodes
export const OPERATING_SYSTEM_NODES = {
    OperatingSystems: {
        id: "Operating Systems",
        label: "Operating Systems",
        position: { x: 0, y: 0 },
        color: "#e84393",
        connectsTo: ["Windows", "Apple", "Linux", "Android"],
        source: "right",
        target: "left",
    },

    Windows: {
        id: "Windows",
        label: "Windows",
        position: { x: 200, y: 50 },
        color: "#0078d4",
        connectsTo: [],
        source: "right",
        target: "left",
    },

    Apple: {
        id: "Apple",
        label: "Apple",
        position: { x: 200, y: -50 },
        color: "#8C2727",
        connectsTo: [],
        source: "right",
        target: "left",
    },

    Linux: {
        id: "Linux",
        label: "Linux",
        position: { x: 200, y: 150 },
        color: "#848C27",
        connectsTo: [],
        source: "right",
        target: "left",
    },

    Android: {
        id: "Android",
        label: "Android",
        position: { x: 200, y: -150 },
        color: "#278C54",
        connectsTo: [],
        source: "right",
        target: "left",
    },
};

// Combined export for backward compatibility
export const NODE_DEFINITIONS = {
    ...FRONTEND_NODES,
    ...BACKEND_NODES,
    ...INFRASTRUCTURE_NODES,
    ...PROGRAMMING_NODES,
    ...OPERATING_SYSTEM_NODES,
};
