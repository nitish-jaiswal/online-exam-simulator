// import {
//   BrowserRouter,
//   Routes,
//   Route,
//   Link,
//   Navigate,
//   useLocation,
// } from "react-router-dom";
// import QuestionBankApp from "./modules/question-bank/App.jsx";
// import RegistrationApp from "./modules/registration/App.jsx";
// import ExamApp from "./modules/exam/App.jsx";
// import ResultsSummarizingApp from "./modules/results-summarizing/App.jsx";
// import LogoutButton from "./LogoutButton.jsx";
// import WelcomePage from "./WelcomePage.jsx";
// import AdminDashboard from "./modules/AdminDashboard.jsx";
// import AdminAuth from "./modules/exam/components/AdminAuth.jsx";
// import { isSuperAdmin, isCandidate } from "./auth.js";

// // Optional: helper to style active link (kept simple here)
// function NavBar() {
//   const location = useLocation();
//   const isHome = location.pathname === "/" || location.pathname === "/welcome";

//   return (
//     <header className="sticky top-0 z-20 bg-white border-b border-gray-200">
//       <nav className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
//         {/* Left: Home with logo (choose either image OR video) */}
//         <Link
//           to="/welcome"
//           className="group inline-flex items-center gap-3 text-gray-900 hover:text-cyan-700 transition-colors focus:outline-none"
//           aria-label="Home"
//         >
//           <div className="h-14 w-14 rounded-full border border-cyan-400 bg-white shadow-[0_0_0_3px_rgba(6,182,212,1)] grid place-items-center">
//             {" "}
//             <span className="text-xs font-extrabold tracking-wide text-cyan-600">
//               {" "}
//               SMART{" "}
//             </span>{" "}
//           </div>
//         </Link>
//         <div className="text-left text-cyan-700 font-bold text-xl md:text-2xl bg-white px-4 py-3 rounded-lg border border-cyan-200 shadow-sm max-w-fit">
//           {" "}
//           System for Monitoring, Assessment, Reporting & Testing{" "}
//         </div>

//         {/* Right: Logout */}
//         <div className="flex items-center gap-2 text-sm sm:text-base font-semibold text-cyan-700 border border-cyan-400 hover:border-cyan-500 transition-colors rounded-lg px-3 py-1.5 bg-white">
//           {" "}
//           <LogoutButton />{" "}
//         </div>
//       </nav>
//     </header>
//   );
// }

// export default function App() {
//   return (
//     <BrowserRouter>
//       <NavBar />

//       <Routes>
//         {/* Landing: Welcome Page */}
//         <Route path="/" element={<WelcomePage />} />

//         {/* Candidate flows (login/register inside RegistrationApp) */}
//         <Route path="/registration/*" element={<RegistrationApp />} />

//         {/* Admin auth + dashboard */}
//         <Route path="/admin/login" element={<AdminAuth />} />
//         <Route path="/admin/dashboard" element={<AdminDashboard />} />

//         {/* Admin modules */}
//         <Route path="/question-bank/*" element={<QuestionBankApp />} />
//         <Route path="/exam/*" element={<ExamApp />} />

//         {/* Candidate results */}
//         <Route
//           path="/results-summarizing/*"
//           element={<ResultsSummarizingApp />}
//         />

//         {/* Explicit Welcome route if bookmarked */}
//         <Route path="/welcome" element={<WelcomePage />} />

//         {/* Optional fallback */}
//         <Route path="*" element={<Navigate to="/" replace />} />
//       </Routes>
//     </BrowserRouter>
//   );
// }

import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  Navigate,
  useLocation,
} from "react-router-dom";
import QuestionBankApp from "./modules/question-bank/App.jsx";
import RegistrationApp from "./modules/registration/App.jsx";
import ExamApp from "./modules/exam/App.jsx";
import ResultsSummarizingApp from "./modules/results-summarizing/App.jsx";
import LogoutButton from "./LogoutButton.jsx";
import WelcomePage from "./WelcomePage.jsx";
import AdminDashboard from "./modules/AdminDashboard.jsx";
import AdminAuth from "./modules/exam/components/AdminAuth.jsx";
import { isSuperAdmin, isCandidate } from "./auth.js";

// Optional: helper to style active link (kept simple here)
function NavBar() {
  const location = useLocation();
  const isHome = location.pathname === "/" || location.pathname === "/welcome";

  return (
    // <-- added id so other components (e.g. QuestionsPage) can measure navbar height
    <header
      id="main-navbar"
      className="sticky top-0 z-20 bg-white border-b border-gray-200"
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
        {/* Left: Home with logo (choose either image OR video) */}
        <Link
          to="/welcome"
          className="group inline-flex items-center gap-3 text-gray-900 hover:text-cyan-700 transition-colors focus:outline-none"
          aria-label="Home"
        >
          <div className="h-14 w-14 rounded-full border border-cyan-400 bg-white shadow-[0_0_0_3px_rgba(6,182,212,1)] grid place-items-center">
            {" "}
            <span className="text-xs font-extrabold tracking-wide text-cyan-600">
              {" "}
              SMART{" "}
            </span>{" "}
          </div>
        </Link>
        <div className="text-left text-cyan-700 font-bold text-xl md:text-2xl bg-white px-4 py-3 rounded-lg border border-cyan-200 shadow-sm max-w-fit">
          {" "}
          System for Monitoring, Assessment, Reporting & Testing{" "}
        </div>

        {/* Right: Logout */}
        <div className="flex items-center gap-2 text-sm sm:text-base font-semibold text-cyan-700 border border-cyan-400 hover:border-cyan-500 transition-colors rounded-lg px-3 py-1.5 bg-white">
          {" "}
          <LogoutButton />{" "}
        </div>
      </nav>
    </header>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <NavBar />

      <Routes>
        {/* Landing: Welcome Page */}
        <Route path="/" element={<WelcomePage />} />

        {/* Candidate flows (login/register inside RegistrationApp) */}
        <Route path="/registration/*" element={<RegistrationApp />} />

        {/* Admin auth + dashboard */}
        <Route path="/admin/login" element={<AdminAuth />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />

        {/* Admin modules */}
        <Route path="/question-bank/*" element={<QuestionBankApp />} />
        <Route path="/exam/*" element={<ExamApp />} />

        {/* Candidate results */}
        <Route
          path="/results-summarizing/*"
          element={<ResultsSummarizingApp />}
        />

        {/* Explicit Welcome route if bookmarked */}
        <Route path="/welcome" element={<WelcomePage />} />

        {/* Optional fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
