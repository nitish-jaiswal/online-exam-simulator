export default function Table({ results }) {
  return (
    <table className="min-w-full table-auto border-collapse border border-gray-200">
      <thead>
        <tr>
          <th className="border px-4 py-2">Candidate Name</th>
          <th className="border px-4 py-2">Email</th>
          <th className="border px-4 py-2">Exam Name</th>
          <th className="border px-4 py-2">Total Score</th>
        </tr>
      </thead>
      <tbody>
        {results.map(result => (
          <tr key={result.candidate_id}>
            <td className="border px-4 py-2">{result.first_name} {result.last_name}</td>
            <td className="border px-4 py-2">{result.email}</td>
            <td className="border px-4 py-2">{result.exam_name}</td>
            <td className="border px-4 py-2">{result.total_score}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
