const express = require("express");
const bodyParser = require("body-parser");
const expressLayouts = require("express-ejs-layouts");

const path = require("path");
const app = express();

// Configure EJS
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.set("layout", "./layout");
app.use(expressLayouts);

// Serve static files
app.use(express.static("public"));
app.use(bodyParser.urlencoded({ extended: true }));

// Data (same as before)
let projects = [
  {
    title: "Movie App",
    description:
      "Developed a Movie app using Flutter with responsive design and intuitive UI.",
    image: "/images/movie.png",
    icon: "fab fa-flutter", // Note: You might need to add Flutter icon or use a different one
    tech: "Flutter",
    link: "https://github.com/HtetYawai/Movie-App",
  },
  {
    title: "Employee Management System",
    description:
      "Object-Oriented Programming project implementing core OOP principles.",
    image: "/images/oop.png",
    icon: "fas fa-code",
    tech: "OOP",
    link: "https://github.com/HtetYawai/Employee-Management-OOP-", // Update with correct link
  },
  {
    title: "Cocktail API App",
    description:
      "Mobile application integrating with the CocktailDB API to display drink recipes.",
    image: "/images/cocktails.png",
    icon: "fas fa-mobile-alt",
    tech: "Flutter",
    link: "https://github.com/HtetYawai/Cocktail", // Update with correct link
  },
];
let blogPosts = [
  {
    title: "🐍 Starting with Python",
    content:
      "I began my programming journey with Python, exploring the basics of loops, functions, and solving problems step by step.",
    tags: ["python", "beginners"],
  },
  {
    title: "🗄️ Diving into Databases",
    content:
      "In my first year of university, I studied database systems and learned SQL, gaining insights into how data is organized and accessed.",
    tags: ["database", "sql"],
  },
  {
    title: "💻 Mastering OOP and Projects",
    content:
      "My second year was all about Object-Oriented Programming (OOP). I built projects that applied concepts like classes, inheritance, and polymorphism.",
    tags: ["oop", "java", "projects"],
  },
  {
    title: "📱 Creating Mobile Apps",
    content:
      "In a mobile programming class, I developed a Flutter application, learning how to design cross-platform apps with responsive and interactive interfaces.",
    tags: ["flutter", "mobile", "dart"],
  },
  {
    title: "🌐 Web Development Skills",
    content:
      "I've also worked on web projects using HTML, CSS, and JavaScript, creating websites ranging from static pages to dynamic, user-friendly designs.",
    tags: ["web", "javascript", "css"],
  },
];
const blogConclusion =
  "Learning to code has been an exciting and rewarding experience for me. Each project and skill I've gained has come with its own challenges, but overcoming them has made me more confident and curious. Sharing my journey allows me to reflect on how far I've come and inspire others who are just starting out. I believe that learning is a never-ending process, and I'm excited to see where this path takes me next.";
let messages = [];

// Routes
app.get("/", (req, res) => {
  res.render("index", {
    title: "Yawai's Portfolio Website",
  });
});

app.get("/projects", (req, res) => {
  res.render("projects", {
    title: "My Projects",
    projects: projects,
  });
});

app.get("/blog", (req, res) => {
  res.render("blog", {
    title: "My Blog",
    blogPosts: blogPosts,
    blogConclusion: blogConclusion,
  });
});

app.get("/contact", (req, res) => {
  res.render("contact", {
    title: "Contact Me",
    message: null,
  });
});

app.get("/admin/messages", (req, res) => {
  res.render("messages", {
    title: "Messages",
    messages: messages, // Pass all messages to the view
  });
});
app.post("/contact", (req, res) => {
  const { name, email, message } = req.body;
  const newMessage = { name, email, message, date: new Date() };
  messages.push(newMessage);
  console.log("New message received:", { name, email, message });

  res.render("contact", {
    title: "Contact Me",
    message: "Thank you for your message! I'll get back to you soon.",
  });
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
