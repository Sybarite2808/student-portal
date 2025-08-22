import { Link, useSearchParams } from 'react-router-dom';

const allStudents = [
  { id: 1, name: 'Alice', course: 'math' },
  { id: 2, name: 'Bob', course: 'science' },
  { id: 3, name: 'Charlie', course: 'math' },
];

const Students = () => {
  const [searchParams] = useSearchParams();
  const course = searchParams.get('course');

  const filteredStudents = course
    ? allStudents.filter(s => s.course === course)
    : allStudents;

  return (
    <div>
      <h3>Students List</h3>
      {filteredStudents.map(student => (
        <div key={student.id}>
          <Link to={`${student.id}`}>{student.name}</Link> ({student.course})
        </div>
      ))}
    </div>
  );
};

export default Students;
