import { useParams } from "react-router-dom";
import Layout from "../Layout/Layout";
import "../css/courses.css";

const coursesData = [
    {
        category: "Programming",
        items: [
            {
                title: "C Programming",
                image: "/images/C-Language.png",
                description: "Learn the fundamentals of C programming including variables, loops, arrays, and functions to build a strong foundation for coding."
            },
            {
                title: "C++ Programming",
                image: "/images/C++Language.png",
                description: "Master Object-Oriented Programming, STL, pointers, and advanced concepts in C++ to develop efficient and scalable applications."
            },
            {
                title: "Python Programming",
                image: "/images/Python-Language.png",
                description: "Beginner-friendly Python course covering syntax, data handling, libraries, and automation for real-world problem solving."
            },
            {
                title: "Java Programming",
                image: "/images/Java-Language.png",
                description: "Comprehensive Java training covering core concepts, OOP principles, multithreading, and file handling for strong development skills."
            },
            {
                title: "Advance Java Programming",
                image: "/images/Advance-Java.png",
                description: "Dive into enterprise development with JDBC, Servlets, JSP, and frameworks to create powerful web-based applications."
            },
            {
                title: "PHP Programming",
                image: "/images/Php-Language.png",
                description: "Learn backend development using PHP with database integration (MySQL), form handling, and dynamic web applications."
            },
        ],
    },
    {
        category: "Software Development",
        items: [
            {
                title: "React.js / Angular.js / Vue.js",
                image: "/images/client-react.jpg",
                description: "Learn modern front-end frameworks to build fast, interactive, and scalable single-page applications with React, Angular, or Vue."
            },
            {
                title: "Web Design & Development",
                image: "/images/web-development.jpg",
                description: "Get hands-on with HTML, CSS, JavaScript, and responsive design to create visually appealing and user-friendly websites."
            },
            {
                title: "Data Structures (Java,C++)",
                image: "/images/cyber-security.jpg",
                description: "Understand core data structures and algorithms in Java & C++ to solve coding problems and improve programming efficiency."
            },
            {
                title: "Full Stack Development - MERN/MEAN",
                image: "/images/web-development.jpg",
                description: "Learn complete web development with MongoDB, Express, React/Angular, and Node.js to become a professional full stack developer."
            },
            {
                title: "Full Stack Development - Java",
                image: "/images/data-science.jpg",
                description: "Explore end-to-end web app development using Java, Spring Boot, Hibernate, and database integration with hands-on projects."
            },
            {
                title: "Full Stack Development - Python",
                image: "/images/data-analytics.jpg",
                description: "Learn Python with Django/Flask frameworks for full stack development, covering backend, frontend, and database connectivity."
            },
            {
                title: "ASP.net with C#",
                image: "/images/asp.net.jpg",
                description: "Develop secure and scalable enterprise-level applications with ASP.NET and C#, integrating database and web technologies."
            },
        ],
    },
    {
        category: "Special Programs",
        items: [
            {
                title: "Machine Learning",
                image: "/images/machine-learning.jpg",
                description: "Understand ML algorithms, supervised/unsupervised learning, and build predictive models using Python libraries like scikit-learn."
            },
            {
                title: "Data Science",
                image: "/images/data-science.jpg",
                description: "Learn data analysis, visualization, statistics, and machine learning techniques to extract insights from large datasets."
            },
            {
                title: "Artificial Intelligence",
                image: "/images/artifitial-intelli.jpg",
                description: "Dive into AI concepts including neural networks, natural language processing, and computer vision to create smart applications."
            },
            {
                title: "Data Analytics - Power BI / Tableau",
                image: "/images/data-analytics.jpg",
                description: "Master data visualization tools Power BI and Tableau to create interactive dashboards and meaningful business reports."
            },
            {
                title: "Cyber Security",
                image: "/images/cyber-sec.jpg",
                description: "Learn ethical hacking, penetration testing, and network security techniques to protect systems against cyber threats."
            },
            {
                title: "DevOps Full Course",
                image: "/images/dev-ops.jpg",
                description: "Understand CI/CD pipelines, containerization (Docker), Kubernetes, and automation tools for efficient DevOps practices."
            },
            {
                title: "Cloud Computing",
                image: "/images/cloud-computing.jpg",
                description: "Get started with AWS, Azure, and Google Cloud to deploy, scale, and manage applications in the cloud environment."
            },
            {
                title: "Robotics Training",
                image: "/images/robotics.jpg",
                description: "Learn robotics programming, sensors, and automation to design and control robots for real-world applications."
            },
        ],
    },
    {
        category: "Creative Courses",
        items: [
            {
                title: "UI / UX Design",
                image: "/images/courses/UI+UX Design.jpg",
                description: "Learn the principles of user interface and experience design to create intuitive, modern, and user-friendly digital products."
            },
            {
                title: "Graphic Designing",
                image: "/images/courses/Graphic Designing.jpg",
                description: "Master Photoshop, Illustrator, and other design tools to create stunning graphics, logos, and branding materials."
            },
            {
                title: "VFX & Video Editing",
                image: "/images/courses/VFX & Video Editing.jpg",
                description: "Explore advanced video editing and visual effects techniques to create cinematic videos and engaging digital content."
            },
            {
                title: "2D & 3D Animation",
                image: "/images/courses/2D & 3D Animation.jpg",
                description: "Learn 2D animation basics and 3D modeling, rigging, and rendering for movies, games, and creative projects."
            },
            {
                title: "Digital Marketing",
                image: "/images/courses/Digital Marketing.jpg",
                description: "Understand SEO, social media marketing, PPC, and email campaigns to promote brands and grow online businesses."
            },
        ],
    },
    {
        category: "Other Programs",
        items: [
            {
                title: "Advance Excel",
                image: "/images/courses/Advance Excel.jpg",
                description: "Learn advanced Excel features including pivot tables, formulas, macros, and data analysis for professional reporting."
            },
            {
                title: "Tally Prime",
                image: "/images/courses/Tally Prime.jpg",
                description: "Master Tally Prime software for accounting, GST, payroll management, and business financial operations."
            },
            {
                title: "Software Testing",
                image: "/images/courses/Software Testing.jpg",
                description: "Understand manual and automated testing techniques to ensure software quality, functionality, and performance."
            },
            {
                title: "Mobile App Development",
                image: "/images/courses/Mobile App Development.jpg",
                description: "Build Android and iOS apps using Flutter, React Native, or native development with hands-on real-world projects."
            },
            {
                title: "Ethical Hacking",
                image: "/images/courses/Ethical Hacking.jpg",
                description: "Learn penetration testing, Kali Linux tools, and vulnerability assessment to secure networks and systems."
            },
            {
                title: "BlockChain Development",
                image: "/images/courses/BlockChain Development.jpg",
                description: "Understand blockchain fundamentals, Ethereum, smart contracts, and DApps for decentralized application development."
            },
            {
                title: "Internet of Things (IoT)",
                image: "/images/courses/Internet of Things (IoT).jpg",
                description: "Learn IoT basics, sensors, and connectivity to build smart devices and integrate them with cloud platforms."
            },
            {
                title: "Aptitude and Reasoning",
                image: "/images/courses/Aptitude and Reasoning.jpg",
                description: "Sharpen your problem-solving, logical reasoning, and aptitude skills for competitive exams and placements."
            },
        ],
    },
    {
        category: "Employability Skills Development Program",
        items: [
            {
                title: "Office Automation (MS Word, Excel, PowerPoint)",
                image: "/images/courses/Office Automation.jpg",
                description: "Learn essential office tools for documentation, data management, and presentations used in every professional workplace."
            },
            {
                title: "Professional Communication",
                image: "/images/courses/Professional Communication.jpg",
                description: "Develop communication skills, email etiquette, and presentation abilities to enhance workplace professionalism."
            },
            {
                title: "English Speaking",
                image: "/images/courses/English Speaking.jpg",
                description: "Improve fluency, grammar, and vocabulary to communicate confidently in English in both professional and personal settings."
            },
            {
                title: "Personality Development",
                image: "/images/courses/Personality Development.jpg",
                description: "Boost confidence, leadership skills, and personal growth with training designed to improve overall personality."
            },
        ],
    },
];


const CourseCategory = () => {
    const { category } = useParams();
    const decodedCategory = decodeURIComponent(category);

    const selectedCategory = coursesData.find(
        (c) => c.category === decodedCategory
    );

    return (
        <Layout>
            <div className="courses-container">
                <h1 className="page-title">{decodedCategory}</h1>

                <div className="courses-grid">
                    {selectedCategory ? (
                        selectedCategory.items.map((item, idx) => (
                            <div key={idx} className="course-card">
                                <img
                                    src={item.image || "/images/courses/default.png"}
                                    alt={item.title}
                                    className="course-img"
                                />
                                <h3>{item.title}</h3>
                                <p className="course-desc">{item.description}</p>
                            </div>
                        ))
                    ) : (
                        <p>No courses found in this category.</p>
                    )}
                </div>
            </div>
        </Layout>
    );
};

export default CourseCategory;
