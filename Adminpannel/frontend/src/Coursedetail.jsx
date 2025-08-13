import { useParams } from "react-router-dom";

const Coursedetails = () => {
    const { id } = useParams(); // URL se course ID le raha hai
    const course = courses.find((c) => c.id === parseInt(id));

    return course ? (
        <>
        <div>
            <h2>{course.title}</h2>
            <img src={course.image} alt={course.title} />
            <p><strong>Subject:</strong> {course.subject}</p>
        </div>
       
        </>
    ) : (
        <p>Course not found</p>
    );
};

export default Coursedetails;
