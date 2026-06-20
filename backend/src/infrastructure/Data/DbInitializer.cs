using System.Linq;
using Portfolio.Api.Domain.Entities;
using Portfolio.Api.Shared.Helpers;

namespace Portfolio.Api.Infrastructure.Data
{
    public static class DbInitializer
    {
        private static readonly Project[] ProjectsToSeed = new[]
        {
            new Project { Title = "Smarty - AI Email Assistant", Category = "Chrome Extension", Icon = "fa-solid fa-wand-magic-sparkles", Description = "Developed an AI-powered Chrome extension to automatically generate professional, contextual email responses within Gmail. Features seamless integration via a one-click \"AI Reply\" button, improving productivity.", Tags = "React,JavaScript,AI,OpenAI,Chrome Extension", LinkText = "View Code", LinkUrl = "https://github.com/patan-abubakar8/smarty-email-assistant" },
            new Project { Title = "Quikart", Category = "E-commerce Platform", Icon = "fa-solid fa-cart-shopping", Description = "Developed a complete full-stack e-commerce platform from scratch. Implemented role-based authentication using JWT security, secured REST APIs, product catalog management, shopping cart, and auto-generated billing.", Tags = "Java,Spring Boot,React,MySQL,JWT", LinkText = "View Code", LinkUrl = "https://github.com/patan-abubakar8/Quikart" },
            new Project { Title = "Securing Data with AI and Blockchain", Category = "Security Research", Icon = "fa-solid fa-shield-halved", Description = "Implemented a secure data storage solution utilizing blockchain technology. Developed smart contracts for integrity and access control, integrated machine learning algorithms to detect anomalies in data access patterns.", Tags = "Blockchain,Smart Contracts,Machine Learning,Python", LinkText = "Case Study", LinkUrl = "#" },
            new Project { Title = "Car Price Predictor", Category = "Machine Learning", Icon = "fa-solid fa-car", Description = "Developed a machine learning model to predict car values based on parameters like make, model, mileage, and year. Handled data preprocessing, model selection, training, and evaluation.", Tags = "Python,scikit-learn,pandas,NumPy,Jupyter", LinkText = "View Details", LinkUrl = "#" }
        };

        private static readonly Skill[] SkillsToSeed = new[]
        {
            // Languages
            new Skill { Name = "Java", Category = "Languages", Description = "Robust, object-oriented language for enterprise backend APIs.", ImageUrl = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" },
            new Skill { Name = "C#", Category = "Languages", Description = "Modern type-safe language for building scalable web APIs and backend systems.", ImageUrl = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg" },
            new Skill { Name = "Python", Category = "Languages", Description = "Versatile language for AI integrations, data pipelines, and scripting.", ImageUrl = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
            new Skill { Name = "JavaScript", Category = "Languages", Description = "Dynamic scripting language for web pages and node runtime scripts.", ImageUrl = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
            new Skill { Name = "SQL", Category = "Languages", Description = "Query language for database schemas, indexing, and optimizations.", ImageUrl = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },

            // Frameworks
            new Skill { Name = "Spring Boot", Category = "Frameworks", Description = "Java framework for building microservices and dependency injection.", ImageUrl = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg" },
            new Skill { Name = "React.js", Category = "Frameworks", Description = "JavaScript component library for building interactive user interfaces.", ImageUrl = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
            new Skill { Name = ".NET Core", Category = "Frameworks", Description = "Cross-platform framework for building high-performance APIs and MVC apps.", ImageUrl = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dot-net/dot-net-original.svg" },
            new Skill { Name = "Tailwind CSS", Category = "Frameworks", Description = "Utility-first CSS framework for rapid interface design.", ImageUrl = "https://cdn.jsdelivr.net/gh/devicons@latest/icons/tailwindcss/tailwindcss-original.svg" },

            // Databases & Tools
            new Skill { Name = "MySQL", Category = "Databases & Tools", Description = "Structured relational database management system.", ImageUrl = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
            new Skill { Name = "MongoDB", Category = "Databases & Tools", Description = "NoSQL document database for scalable JSON-like document structures.", ImageUrl = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
            new Skill { Name = "Redis", Category = "Databases & Tools", Description = "In-memory caching store to optimize endpoint latencies.", ImageUrl = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg" },
            new Skill { Name = "Docker", Category = "Databases & Tools", Description = "Containerization platform to build, ship, and run services consistently.", ImageUrl = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" },
            new Skill { Name = "Git & GitHub", Category = "Databases & Tools", Description = "Distributed version control and code collaboration hosting.", ImageUrl = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },

            // Concepts
            new Skill { Name = "OOP & SOLID", Category = "Concepts", Description = "Software engineering principles for scalable, clean code.", ImageUrl = "" },
            new Skill { Name = "System Design", Category = "Concepts", Description = "Architecting reliable, load-balanced distributed systems.", ImageUrl = "" },
            new Skill { Name = "Microservices", Category = "Concepts", Description = "Designing independent, decoupled backend service modules.", ImageUrl = "" },
            new Skill { Name = "API Design", Category = "Concepts", Description = "REST conventions, authentication flow, and stateless session design.", ImageUrl = "" }
        };

        private static readonly JourneyItem[] JourneyItemsToSeed = new[]
        {
            new JourneyItem { Grade = "Trainee Software Developer", Institution = "Star Knowledge", Score = "Full-time Work", Location = "Bengaluru, India", Period = "2025 Nov - Present", Icon = "fa-solid fa-briefcase" },
            new JourneyItem { Grade = "Software Intern", Institution = "Tap Academy", Score = "Internship", Location = "Bengaluru, India", Period = "2024 Feb - 2025 Jan", Icon = "fa-solid fa-briefcase" },
            new JourneyItem { Grade = "B.Tech - Computer Science Engineering", Institution = "R K College of Engineering", Score = "7.5/10 (70%)", Location = "Vijayawada, AP, India", Period = "2020 - 2024", Icon = "fa-solid fa-graduation-cap" },
            new JourneyItem { Grade = "12th Grade (Intermediate)", Institution = "Sri Sai Junior College", Score = "10/10 (96%)", Location = "Bapatla, AP, India", Period = "2018 - 2020", Icon = "fa-solid fa-school" },
            new JourneyItem { Grade = "10th Grade (SSC)", Institution = "Akshar Vidya Bhavan High School", Score = "10/10 (95%)", Location = "Bapatla, AP, India", Period = "2018 Passed", Icon = "fa-solid fa-book-open" }
        };

        private static void seedUsers(AppDbContext context, string adminUser, string adminPass)
        {
            var user = context.Users.FirstOrDefault();
            if (user == null)
            {
                context.Users.Add(new User { Username = adminUser, PasswordHash = HashHelper.hashPassword(adminPass) });
            }
            else if (user.Username != adminUser)
            {
                user.Username = adminUser;
                user.PasswordHash = HashHelper.hashPassword(adminPass);
                context.Users.Update(user);
            }
        }

        private static void seedContent(AppDbContext context)
        {
            if (!context.Projects.Any())
            {
                context.Projects.AddRange(ProjectsToSeed);
            }
            else
            {
                var smarty = context.Projects.FirstOrDefault(p => p.Title == "Smarty - AI Email Assistant");
                if (smarty != null && smarty.LinkUrl == "https://github.com/patan-abubakar8")
                {
                    smarty.LinkUrl = "https://github.com/patan-abubakar8/smarty-email-assistant";
                    context.Projects.Update(smarty);
                }
            }
            if (!context.Skills.Any()) context.Skills.AddRange(SkillsToSeed);
            if (!context.JourneyItems.Any()) context.JourneyItems.AddRange(JourneyItemsToSeed);
            if (!context.Updates.Any())
            {
                context.Updates.Add(new Update { Content = "Scaffolded the portfolio site backend with .NET 10 Web API, Entity Framework Core, and SQLite!", CreatedAt = System.DateTime.UtcNow.AddDays(-3) });
            }
            if (!context.Blogs.Any())
            {
                context.Blogs.Add(new Blog { Title = "Building Clean Architecture Web APIs with ASP.NET Core & SQLite", Content = "In this article, I discuss how to architect a modern C# .NET Web API from scratch using SQLite as a local datastore, setting up JWT security, and optimizing database context instantiation for high-performance portfolio applications...", Tags = "C#,.NET,Clean Architecture,SQL", CreatedAt = System.DateTime.UtcNow.AddDays(-2) });
            }
        }

        public static void initialize(AppDbContext context, string defaultAdminUsername, string defaultAdminPassword)
        {
            bool databaseCreated = false;
            try
            {
                // Query ImageUrl to verify if the new schema is present
                var test = context.Skills.Select(s => s.ImageUrl).FirstOrDefault();
            }
            catch
            {
                // If it fails, drop the database to recreate it with the new schema
                try
                {
                    context.Database.EnsureDeleted();
                }
                catch { }
            }

            databaseCreated = context.Database.EnsureCreated();
            
            // Only seed if the database schema was newly created or if there are no users.
            // This prevents overwriting user modifications on every backend restart.
            if (databaseCreated || !context.Users.Any())
            {
                seedUsers(context, defaultAdminUsername, defaultAdminPassword);
                seedContent(context);
                context.SaveChanges();
            }
        }
    }
}
