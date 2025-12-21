import { courses } from "../data/courses";

export default function Practice() {
  return (
    <div className="page">
      <h2>Practice Courses</h2>
      <div className="grid">
        {courses.map((c) => (
          <div key={c} className="card">
            {c}
            <p>Ask AI to clear doubts</p>
          </div>
        ))}
      </div>
    </div>
  );
}
