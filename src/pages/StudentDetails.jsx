import { useParams } from 'react-router-dom';

const studentData = {
  1: { name: 'Alice', course: 'math' },
  2: { name: 'Bob', course: 'science' },
  3: { name: 'Charlie', course: 'math' },
};

const StudentDetails = () => {
  const { id } = useParams();
  const student = studentData[id];

  return student ? (
    <div>
      <h3>Student Details</h3>
      <p>Name: {student.name}</p>
      <p>Course: {student.course}</p>
    </div>
  ) : (
    <p>Student not found</p>
  );
};

export default StudentDetails;
