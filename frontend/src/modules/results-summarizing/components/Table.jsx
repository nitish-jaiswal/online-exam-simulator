export default function Table({ results }) {
  return (
    <div className="overflow-x-auto p-6">

    <table className="min-w-full table-auto border-collapse border border-gray-200">
      <thead>
       <tr className="bg-blue-100">
            <th className="border px-6 py-3 text-left text-sm font-medium text-gray-700">First Name</th>
            <th className="border px-6 py-3 text-left text-sm font-medium text-gray-700">Last Name</th>
            <th className="border px-6 py-3 text-left text-sm font-medium text-gray-700">Email</th>
            <th className="border px-6 py-3 text-left text-sm font-medium text-gray-700">Exam Name</th>
            <th className="border px-6 py-3 text-left text-sm font-medium text-gray-700">Marks</th>
            <th className="border px-6 py-3 text-left text-sm font-medium text-gray-700">Total Marks</th> 
          </tr>
      </thead>
      <tbody>
        {results.map(result => (
          <tr key={result.candidate_id} className="hover:bg-gray-50">
           <td className="border px-6 py-3 text-sm font-medium text-gray-700">{result.firstName}</td>
              <td className="border px-6 py-3 text-sm font-medium text-gray-700">{result.lastName}</td>
              <td className="border px-6 py-3 text-sm font-medium text-gray-700">{result.email}</td>
              <td className="border px-6 py-3 text-sm font-medium text-gray-700">{result.examName}</td>
              <td className="border px-6 py-3 text-sm font-medium text-gray-700">{result.totalScore}</td>
              <td className="border px-6 py-3 text-sm font-medium text-gray-700">{100}</td> 
          </tr>
        ))}
      </tbody>
    </table>
        </div>

  );
}
