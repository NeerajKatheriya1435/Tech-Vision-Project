// import React, { useState } from "react";
// import Layout from "../Layout/Layout";
// import "../css/courses.css";

// const Courses = () => {
//   const [search, setSearch] = useState("");
//   const [filter, setFilter] = useState("All");

//   const coursesData = [
//     {
//       category: "Programming",
//       items: [
//         "C Programming",
//         "C++ Programming",
//         "PHP Programming",
//         "Java Programming",
//         "Advance Java Programming",
//         "Python Programming",
//       ],
//     },
//     {
//       category: "Software Development",
//       items: [
//         "React.js / Angular.js / Vue.js",
//         "Web Design & Development",
//         "Data Structures (Java,C++)",
//         "Full Stack Developement - MERN/MEAN",
//         "Full Stack Developement - Java",
//         "Full Stack Developement - Python",
//         "ASP.net with C#",
//       ],
//     },
//     {
//       category: "Special Programs",
//       items: [
//         "Machine Learning",
//         "Data Science",
//         "Artifitial Intelligence",
//         "Data Analytics - Power BI / Tableau",
//         "Cyber Security",
//         "DevOps Full Course",
//         "Cloud Computing",
//         "Robotics",
//       ],
//     },
//     {
//       category: "Creative Courses",
//       items: [
//         "UI / UX Design",
//         "Graphic Desgning",
//         "VFX & Video Editing",
//         "2d & 3d Animation",
//         "Digital Marketing",
//       ],
//     },
//     {
//       category: "Other Programs",
//       items: [
//         "Advance Excel",
//         "Tally Prime",
//         "Software Testing",
//         "Mobile App Developement",
//         "Ethical Hacking",
//         "BlockChain Developement",
//         "Internet of Things (IoT)",
//         "Aptitude and Reasoning",
//       ],
//     },

//     {
//       category: "Employability Skills Development Program",
//       items: [
//         "Office Aumation (MS Word, Excel, Powerpoint)",
//         "Professional Communication",
//         "English Speaking",
//         "Personality Developement",
//       ],
//     },
//   ];

//   const popularCourses = [
//     "Python Programming",
//     "React.js",
//     "Data Structures in C++",
//     "Cybersecurity Basics",
//   ];

//   // ✅ First filter by category selection
//   const filteredByCategory =
//     filter === "All"
//       ? coursesData
//       : coursesData.filter((course) => course.category === filter);

//   // ✅ Then filter items by search
//   const finalFiltered = filteredByCategory
//     .map((course) => {
//       const matchedItems = course.items.filter((item) =>
//         item.toLowerCase().includes(search.toLowerCase())
//       );
//       if (matchedItems.length > 0) {
//         return { ...course, items: matchedItems };
//       }
//       return null;
//     })
//     .filter(Boolean); // remove null categories

//   return (
//     <Layout>
//       <div className="courses-container">
//         <h1 className="page-title">Our Courses</h1>

//         {/* 🔍 Filter & Search */}
//         <div className="filter-search">
//           <input
//             type="text"
//             placeholder="Search courses..."
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//           />
//           <select value={filter} onChange={(e) => setFilter(e.target.value)}>
//             <option value="All">All Categories</option>
//             {coursesData.map((c, idx) => (
//               <option key={idx} value={c.category}>
//                 {c.category}
//               </option>
//             ))}
//           </select>
//         </div>

//         {/* ⭐ Popular Courses */}
//         <div className="popular-courses">
//           <h2 className="pop-course-heading">⭐ Popular Courses</h2>
//           <div className="popular-list">
//             {popularCourses.map((course, idx) => (
//               <div key={idx} className="popular-card">
//                 {course}
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* 🗂 All Courses */}
//         <div className="courses-grid">
//           {finalFiltered.length > 0 ? (
//             finalFiltered.map((course, index) => (
//               <div className="course-card" key={index}>
//                 <h2>{course.category}</h2>
//                 <ul>
//                   {course.items.map((item, idx) => (
//                     <li key={idx}>{item}</li>
//                   ))}
//                 </ul>
//               </div>
//             ))
//           ) : (
//             <p className="no-result">No matching courses found.</p>
//           )}
//         </div>

//         {/* 📅 Upcoming Batches */}
//         <div className="upcoming-batches">
//           <h2 className="pop-course-heading">📅 Upcoming Batches</h2>
//           <ul>
//             <li>Python Programming - 5th Sept</li>
//             <li>React.js - 10th Sept</li>
//             <li>Data Science - 15th Sept</li>
//           </ul>
//         </div>

//         {/* ❓ FAQs */}
//         <div className="faqs">
//           <h2 className="pop-course-heading">❓ FAQs</h2>
//           <details>
//             <summary>What is the duration of courses?</summary>
//             <p>Most courses last 2-3 months depending on the module.</p>
//           </details>
//           <details>
//             <summary>Do you provide certificates?</summary>
//             <p>Yes, we provide certificates after successful completion.</p>
//           </details>
//           <details>
//             <summary>Are the classes online or offline?</summary>
//             <p>We offer both online and offline options.</p>
//           </details>
//         </div>
//       </div>
//     </Layout>
//   );
// };

// export default Courses;


import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // ✅ import navigate
import Layout from "../Layout/Layout";
import "../css/courses.css";

const Courses = () => {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const navigate = useNavigate(); // ✅ navigation hook

  const coursesData = [
    {
      category: "Programming",
      items: [
        "C Programming",
        "C++ Programming",
        "PHP Programming",
        "Java Programming",
        "Advance Java Programming",
        "Python Programming",
      ],
    },
    {
      category: "Software Development",
      items: [
        "React.js / Angular.js / Vue.js",
        "Web Design & Development",
        "Data Structures (Java,C++)",
        "Full Stack Developement - MERN/MEAN",
        "Full Stack Developement - Java",
        "Full Stack Developement - Python",
        "ASP.net with C#",
      ],
    },
    {
      category: "Special Programs",
      items: [
        "Machine Learning",
        "Data Science",
        "Artifitial Intelligence",
        "Data Analytics - Power BI / Tableau",
        "Cyber Security",
        "DevOps Full Course",
        "Cloud Computing",
        "Robotics",
      ],
    },
    {
      category: "Creative Courses",
      items: [
        "UI / UX Design",
        "Graphic Desgning",
        "VFX & Video Editing",
        "2d & 3d Animation",
        "Digital Marketing",
      ],
    },
    {
      category: "Other Programs",
      items: [
        "Advance Excel",
        "Tally Prime",
        "Software Testing",
        "Mobile App Developement",
        "Ethical Hacking",
        "BlockChain Developement",
        "Internet of Things (IoT)",
        "Aptitude and Reasoning",
      ],
    },

    {
      category: "Employability Skills Development Program",
      items: [
        "Office Aumation (MS Word, Excel, Powerpoint)",
        "Professional Communication",
        "English Speaking",
        "Personality Developement",
      ],
    },
  ];

  const popularCourses = [
    "Python Programming",
    "React.js",
    "Data Structures in C++",
    "Cybersecurity Basics",
  ];

  // ✅ First filter by category selection
  const filteredByCategory =
    filter === "All"
      ? coursesData
      : coursesData.filter((course) => course.category === filter);

  // ✅ Then filter items by search
  const finalFiltered = filteredByCategory
    .map((course) => {
      const matchedItems = course.items.filter((item) =>
        item.toLowerCase().includes(search.toLowerCase())
      );
      if (matchedItems.length > 0) {
        return { ...course, items: matchedItems };
      }
      return null;
    })
    .filter(Boolean); // remove null categories

  return (
    <Layout>
      <div className="courses-container">
        <h1 className="page-title">Our Courses</h1>

        {/* 🔍 Filter & Search */}
        <div className="filter-search">
          <input
            type="text"
            placeholder="Search courses..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="All">All Categories</option>
            {coursesData.map((c, idx) => (
              <option key={idx} value={c.category}>
                {c.category}
              </option>
            ))}
          </select>
        </div>

        {/* ⭐ Popular Courses */}
        <div className="popular-courses">
          <h2 className="pop-course-heading">⭐ Popular Courses</h2>
          <div className="popular-list">
            {popularCourses.map((course, idx) => (
              <div key={idx} className="popular-card">
                {course}
              </div>
            ))}
          </div>
        </div>

        {/* 🗂 All Courses */}
        <div className="courses-grid">
          {finalFiltered.length > 0 ? (
            finalFiltered.map((course, index) => (
              <div
                className="course-card clickable" // ✅ clickable class
                key={index}
                onClick={() =>
                  navigate(`/courses/${encodeURIComponent(course.category)}`)
                }
              >
                <h2>{course.category}</h2>
                <ul>
                  {course.items.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            ))
          ) : (
            <p className="no-result">No matching courses found.</p>
          )}
        </div>

        {/* 📅 Upcoming Batches */}
        <div className="upcoming-batches">
          <h2 className="pop-course-heading">📅 Upcoming Batches</h2>
          <ul>
            <li>Python Programming - 5th Sept</li>
            <li>React.js - 10th Sept</li>
            <li>Data Science - 15th Sept</li>
          </ul>
        </div>

        {/* ❓ FAQs */}
        <div className="faqs">
          <h2 className="pop-course-heading">❓ FAQs</h2>
          <details>
            <summary>What is the duration of courses?</summary>
            <p>Most courses last 2-3 months depending on the module.</p>
          </details>
          <details>
            <summary>Do you provide certificates?</summary>
            <p>Yes, we provide certificates after successful completion.</p>
          </details>
          <details>
            <summary>Are the classes online or offline?</summary>
            <p>We offer both online and offline options.</p>
          </details>
        </div>
      </div>
    </Layout>
  );
};

export default Courses;
