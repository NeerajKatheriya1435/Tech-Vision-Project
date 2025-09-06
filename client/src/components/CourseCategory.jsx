import { useParams } from "react-router-dom";
import Layout from "../Layout/Layout";
import "../css/courses.css";

const coursesData = [
    {
        category: "Programming",
        items: [
            {
                title: "C Programming",
                image: "https://media.licdn.com/dms/image/v2/D5612AQEZDCDbq8DKEQ/article-cover_image-shrink_600_2000/article-cover_image-shrink_600_2000/0/1683863373095?e=2147483647&v=beta&t=TKfTjPi5bUzE9iPhu_ab-AfknjXJJlyQC7VQ4wXsk6I",
                description: "Learn the fundamentals of C programming including variables, loops, and functions."
            },
            {
                title: "C++ Programming",
                image: "https://bs-uploads.toptal.io/blackfish-uploads/components/blog_post_page/4087150/cover_image/regular_1708x683/cover-0828_AfterAllTheseYearstheWorldisStillPoweredbyCProgramming_Razvan_Newsletter-09c602d672400e97949703273ad4fc66.png",
                description: "Master OOP concepts, STL, and advanced programming with C++."
            },
            {
                title: "Python Programming",
                image: "/images/courses/python.png",
                description: "Beginner-friendly course to learn Python basics, data handling, and automation."
            },
            {
                title: "Java Programming",
                image: "/images/courses/java.png",
                description: "Comprehensive Java course covering core and advanced Java features."
            },
            {
                title: "Advance Java Programming",
                image: "/images/courses/java-advance.png",
                description: "Build enterprise applications with JDBC, Servlets, and JSP."
            },
            {
                title: "PHP Programming",
                image: "/images/courses/php.png",
                description: "Learn backend web development with PHP and MySQL integration."
            },
        ],
    },
    {
        category: "Special Programs",
        items: [
            {
                title: "Data Science",
                image: "/images/courses/datascience.png",
                description: "Learn data cleaning, visualization, and predictive modeling using Python."
            },
            {
                title: "Machine Learning",
                image: "/images/courses/ml.png",
                description: "Understand ML algorithms and build predictive models with hands-on projects."
            },
            {
                title: "Cyber Security",
                image: "/images/courses/cyber.png",
                description: "Learn ethical hacking, network security, and cyber threat prevention."
            },
            {
                title: "Cloud Computing",
                image: "/images/courses/cloud.png",
                description: "Get started with AWS, Azure, and Google Cloud for scalable applications."
            },
        ],
    },
    // 👉 Baaki categories bhi isi tarah add kar sakte ho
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
