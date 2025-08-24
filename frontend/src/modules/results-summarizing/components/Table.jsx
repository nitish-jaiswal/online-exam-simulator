
//reverying back to dropdown stage
// import React from 'react';

// // Reusable Table Component
// const Table = ({ columns, data }) => {
//   if (data.length === 0) return <p>No data available.</p>;

//   return (
//     <table border="1" cellPadding="10" style={{ width: '100%', textAlign: 'center' }}>
//       <thead>
//         <tr>
//           {columns.map((column, index) => (
//             <th key={index}>{column}</th>
//           ))}
//         </tr>
//       </thead>
//       <tbody>
//         {data.map((row, index) => (
//           <tr key={index}>
//             {columns.map((column, colIndex) => {
//               if (column === 'Section Scores') {
//                 return (
//                   <td key={colIndex}>
//                     {Object.entries(row.section_scores).map(([section, { score, max_score }]) => (
//                       <p key={section}>
//                         {`${section}: ${score} / ${max_score}`}
//                       </p>
//                     ))}
//                   </td>
//                 );
//               } else if (column === 'Total Score') {
//                 return <td key={colIndex}>{row.total_score}</td>;
//               } else if (column === 'Max Score') {
//                 return <td key={colIndex}>{row.max_score}</td>;
//               } else {
//                 return <td key={colIndex}>{row[column.toLowerCase().replace(' ', '_')]}</td>;
//               }
//             })}
//           </tr>
//         ))}
//       </tbody>
//     </table>
//   );
// };

// export default Table;







// export default function Table({ results }) {
//   return (
//     <div className="overflow-x-auto p-6">

//     <table className="min-w-full table-auto border-collapse border border-gray-200">
//       <thead>
//        <tr className="bg-blue-100">
//             <th className="border px-6 py-3 text-left text-sm font-medium text-gray-700">First Name</th>
//             <th className="border px-6 py-3 text-left text-sm font-medium text-gray-700">Last Name</th>
//             <th className="border px-6 py-3 text-left text-sm font-medium text-gray-700">Email</th>
//             <th className="border px-6 py-3 text-left text-sm font-medium text-gray-700">Exam Name</th>
//             <th className="border px-6 py-3 text-left text-sm font-medium text-gray-700">Marks</th>
//             <th className="border px-6 py-3 text-left text-sm font-medium text-gray-700">Total Marks</th> 
//           </tr>
//       </thead>
//       <tbody>
//         {results.map(result => (
//           <tr key={result.candidate_id} className="hover:bg-gray-50">
//            <td className="border px-6 py-3 text-sm font-medium text-gray-700">{result.firstName}</td>
//               <td className="border px-6 py-3 text-sm font-medium text-gray-700">{result.lastName}</td>
//               <td className="border px-6 py-3 text-sm font-medium text-gray-700">{result.email}</td>
//               <td className="border px-6 py-3 text-sm font-medium text-gray-700">{result.examName}</td>
//               <td className="border px-6 py-3 text-sm font-medium text-gray-700">{result.totalScore}</td>
//               <td className="border px-6 py-3 text-sm font-medium text-gray-700">{100}</td> 
//           </tr>
//         ))}
//       </tbody>
//     </table>
//         </div>

//   );
// }
