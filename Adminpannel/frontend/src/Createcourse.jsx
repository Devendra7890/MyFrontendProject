import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from 'axios';
import Course from './Course';
import "./Course.css";

const CreateCourse = () => {
    const [selectedSubject, setSelectedSubject] = useState("Python");
    const [selectedCourse, setSelectedCourse] = useState(null);
    const [modalOpen, setModalOpen] = useState(false);
    //  const navigate = useNavigate();
    const [courseDetails, setCourseDetails] = useState({
        title: "",
        description: "",
        media: null,
        price: "Free",
    });
    const [subjects, setSubject] = useState([]);
    useEffect(() => {
        async function getSubject() {
            let subs = await axios.get("http://localhost:4400/exampletable");
            setSubject(subs.data)
        }
        getSubject();
    }, [])
    ///////////////
    // const subjects = ["Python", "JavaScript", "React", "Data Science", "DBMS"];
    const courses = [
        { id: 1, subject: "Python", title: "Complete Python Bootcamp", description: "Python Bootcamp ek short-term training hota hai jisme Python programming beginner se advanced level tak sikhayi jaati hai. Isme basic syntax, loops, functions, OOP, file handling, web scraping, APIs, aur projects cover hote hain  .", image: "https://www.teachingpersonnel.com/img/P23xOMwovU0LOwjaBTTvuQ/art_teacher.jpg?v=ed1dc5eb42ddb115b15baf8cc272bdad" },
        { id: 2, title: "Python for Data Science", subject: "Python", description: "Python is the most popular language for data science due to its simplicity and powerful libraries.", image: "https://onlinedegrees.sandiego.edu/wp-content/uploads/2023/01/DataScience.jpg" },
        { id: 3, title: "Advanced Python Programming", subject: "Python", description: "Advanced Python focuses on powerful features like OOP, decorators, generators, and context managersIt also includes concepts like multithreading, multiprocessing, and memory management for performance.Mastering these topics helps you write cleaner, faster, and more scalable Python code.", image: "https://djgeqya1wekbj.cloudfront.net/product-images/600-600/Python-Advanced-L4---1200x600.jpg" },
        { id: 4, title: "JavaScript Basics", subject: "JavaScript", description: "JavaScript is a versatile scripting language used to create dynamic and interactive web pagesIt runs in the browser and handles tasks like form validation, animations, and API communication.With frameworks like React, Angular, and Node.js, JavaScript powers both frontend and backend development.", image: "https://bairesdev.mo.cloudinary.net/blog/2023/08/What-Is-JavaScript-Used-For.jpg?tx=w_1920,q_auto" },
        { id: 5, title: "Advanced JavaScript", subject: "JavaScript", description: "Advanced JavaScript focuses on mastering asynchronous programming with concepts like **promises**, **async/await**, and the **event loop**. It also dives into the behavior of **`this`**, **closures**, and **scopes** for better control over functions and memory. Understanding these topics is essential for building complex, optimized, and maintainable web applications.", image: "https://geekyshows.blr1.cdn.digitaloceanspaces.com/media/course_thumbnail/Advance_Javascript.jpg" },
        { id: 6, title: "JavaScript UI Components", subject: "JavaScript", description: "JavaScript UI components are reusable pieces of code that control the structure, behavior, and style of elements in a user interface. They are commonly used in frameworks like React, Vue, and Angular to build dynamic, interactive apps. These components make development faster, more organized, and help maintain consistency across the UI.", image: "https://static-assets.codecademy.com/assets/course-landing-page/meta/16x9/introduction-to-javascript.jpg" },
        { id: 7, title: "Mastering React", subject: "React", description: "React is a JavaScript library for building user interfaces, particularly for single-page applications. It allows developers to create reusable UI components and manage the state of their applications efficiently. React's virtual DOM ensures optimal performance by minimizing direct updates to the real DOM", image: "https://static-assets.codecademy.com/assets/course-landing-page/meta/16x9/react-101.jpg" },
        { id: 8, title: "React Performance Optimization", subject: "React", description: "Performance optimization in React involves techniques like memoization, lazy loading, and code splitting to reduce unnecessary re-renders and improve loading times. Using React's PureComponent and React.memo helps prevent unnecessary re-renders by checking prop changes.", image: "https://d2ms8rpfqc4h24.cloudfront.net/React_Performance_Optimization_Techniques_0bf4828f5a.jpg" },
        { id: 9, title: "Building React UI Systems", subject: "React", description: "Building a React UI system involves creating reusable and customizable components that maintain consistency across the application. Start by organizing components into a design system, including buttons, inputs, modals, and layout components. Utilize tools like styled-components or CSS-in-JS for styling, and implement design tokens for colors, typography, and spacing to ensure uniformity.", image: "https://miro.medium.com/v2/resize:fit:1400/0*w1hZjZsVniF7J8lw" },
        { id: 10, title: "Data Science Essentials", subject: "Data Science", description: "Data science is a multidisciplinary field that uses scientific methods, processes, algorithms, and systems to extract knowledge and insights from structured and unstructured data. It combines elements from statistics, computer science, and domain expertise to analyze and interpret complex data sets.", image: "https://www.mygreatlearning.com/blog/wp-content/uploads/2019/09/What-is-data-science-2.jpg" },
        { id: 11, title: "Machine Learning Basics", subject: "Data Science", description: "Machine learning (ML) is a subset of artificial intelligence (AI) that focuses on building algorithms and models that allow computers to learn from data and make predictions or decisions without being explicitly programmed", image: "https://xiengineering.com/wp-content/uploads/2023/10/AdobeStock_519767884-1-scaled.jpeg" },
        { id: 12, title: "Deep Learning Techniques", subject: "Data Science", description: "Deep learning techniques use neural networks with multiple layers to model complex data patterns. Key techniques include CNNs for image recognition, RNNs for sequence data like text and speech, and GANs for generating realistic synthetic data.", image: "https://veritis.com/wp-content/uploads/2022/05/comparison-between-deep-learning-and-machine-learning.jpg" },

    ];
    ///////////////
    const handleChange = (e) => {
        setCourseDetails({ ...courseDetails, [e.target.name]: e.target.value });
    };

    const handleFileUpload = (e) => {
        setCourseDetails({ ...courseDetails, media: e.target.files[0] });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert("Course Created Successfully!");
    };

    const openModal = (course) => {
        setSelectedCourse(course);
        setModalOpen(true);
    };

    // Function to close modal
    const closeModal = () => {
        setModalOpen(false);
        setSelectedCourse(null);
    };



    return (
        <>
            <p className="toptext">Courses</p>

            <div className="container">
                <div className="course-panel">
                    <div className="subject-buttons">
                        {subjects.map((subject) => (
                            <button key={subject.id} onClick={() => setSelectedSubject(subject.subjectname)}>
                                {subject.subjectname}
                            </button>
                        ))}
                    </div>

                    <div className="course-list">
                        {courses.filter((course) => course.subject === selectedSubject).slice(0, 3).map((course) => (
                            <div
                                key={course.id}
                                className="course-card"
                                onClick={() => openModal(course)} // ✅ Open modal on click
                                style={{ cursor: "pointer" }}
                            // onClick={() => navigate(`/course/${course.id}`)} // ✅ Correct navigation

                            >
                                <img src={course.image} alt={course.title} className="course-image" />
                                <h3>{course.title}</h3>
                                <p>Subject: {course.subject}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {modalOpen && selectedCourse && (
                <div className="modal">
                    <div className="modal-content">
                        <button className="close-button" onClick={closeModal}>✖</button>
                        <h2>{selectedCourse.title}</h2>
                        <img src={selectedCourse.image} alt={selectedCourse.title} className="modal-image" />
                        <p><strong>Subject:</strong> {selectedCourse.subject}</p>
                        <p><strong>Description:</strong> {selectedCourse.description}</p>
                        <p><strong>EntryFees:$50</strong> {selectedCourse.price}</p>
                    </div>
                </div>
            )}
            <Course />
        </>
    );


}
export default CreateCourse;

