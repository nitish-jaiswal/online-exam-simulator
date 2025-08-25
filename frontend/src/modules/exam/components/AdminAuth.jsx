// import React, { useState } from "react";

// const AdminAuth = () => {
//   const [activeTab, setActiveTab] = useState("login"); // login | register
//   const [formData, setFormData] = useState({
//     username: "",
//     password: "",
//     email: "",
//   });
//   const [message, setMessage] = useState("");

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleRegister = async (e) => {
//     e.preventDefault();
//     setMessage("");

//     try {
//       const res = await fetch("http://localhost:8082/admin/register", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           username: formData.username,
//           password: formData.password,
//           email: formData.email,
//         }),
//       });

//       const data = await res.json();
//       if (res.ok) {
//         setMessage(data.message || "Registration successful");
//         setFormData({ username: "", password: "", email: "" });
//         setActiveTab("login");
//       } else {
//         setMessage(data.message || "Registration failed");
//       }
//     } catch (err) {
//       setMessage("Error connecting to server");
//     }
//   };

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     setMessage("");

//     try {
//       const res = await fetch("http://localhost:8082/admin/login", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           username: formData.username,
//           password: formData.password,
//         }),
//       });

//       const data = await res.json();
//       if (res.ok && data.token) {
//         localStorage.setItem("token", data.token);
//         setMessage("Login successful! Token saved.");
//         setFormData({ username: "", password: "", email: "" });
//       } else {
//         setMessage(data.message || "Login failed");
//       }
//     } catch (err) {
//       setMessage("Error connecting to server");
//     }
//   };

//   return (
//     <div className="w-full max-w-sm mx-auto mt-14 p-6 bg-white shadow-lg rounded-lg text-center font-sans">
//       {/* Tabs */}
//       <div className="flex justify-around mb-6">
//         <button
//           className={`px-5 py-2 rounded-md transition-colors duration-200 ${
//             activeTab === "login"
//               ? "bg-cyan-500 text-white"
//               : "bg-gray-100 text-gray-700 hover:bg-gray-200"
//           }`}
//           onClick={() => setActiveTab("login")}
//         >
//           Login
//         </button>
//         <button
//           className={`px-5 py-2 rounded-md transition-colors duration-200 ${
//             activeTab === "register"
//               ? "bg-cyan-500 text-white"
//               : "bg-gray-100 text-gray-700 hover:bg-gray-200"
//           }`}
//           onClick={() => setActiveTab("register")}
//         >
//           Register
//         </button>
//       </div>

//       {/* Forms */}
//       {activeTab === "login" ? (
//         <form onSubmit={handleLogin} className="flex flex-col gap-4">
//           <input
//             type="text"
//             name="username"
//             placeholder="Username"
//             value={formData.username}
//             onChange={handleChange}
//             required
//             className="px-4 py-2 border rounded-md focus:ring-2 focus:ring-cyan-400 focus:outline-none"
//           />
//           <input
//             type="password"
//             name="password"
//             placeholder="Password"
//             value={formData.password}
//             onChange={handleChange}
//             required
//             className="px-4 py-2 border rounded-md focus:ring-2 focus:ring-cyan-400 focus:outline-none"
//           />
//           <button
//             type="submit"
//             className="bg-cyan-600 hover:bg-cyan-700 text-white py-2 rounded-md transition-colors"
//           >
//             Login
//           </button>
//         </form>
//       ) : (
//         <form onSubmit={handleRegister} className="flex flex-col gap-4">
//           <input
//             type="text"
//             name="username"
//             placeholder="Username"
//             value={formData.username}
//             onChange={handleChange}
//             required
//             className="px-4 py-2 border rounded-md focus:ring-2 focus:ring-cyan-400 focus:outline-none"
//           />
//           <input
//             type="password"
//             name="password"
//             placeholder="Password"
//             value={formData.password}
//             onChange={handleChange}
//             required
//             className="px-4 py-2 border rounded-md focus:ring-2 focus:ring-cyan-400 focus:outline-none"
//           />
//           <input
//             type="email"
//             name="email"
//             placeholder="Email"
//             value={formData.email}
//             onChange={handleChange}
//             required
//             className="px-4 py-2 border rounded-md focus:ring-2 focus:ring-cyan-400 focus:outline-none"
//           />
//           <button
//             type="submit"
//             className="bg-cyan-600 hover:bg-cyan-700 text-white py-2 rounded-md transition-colors"
//           >
//             Register
//           </button>
//         </form>
//       )}

//       {/* Message */}
//       {message && (
//         <p className="mt-4 text-sm font-medium text-green-600">{message}</p>
//       )}
//     </div>
//   );
// };

// export default AdminAuth;

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const AdminAuth = () => {
  const [activeTab, setActiveTab] = useState("login"); // login | register
  const [formData, setFormData] = useState({
    username: "",
    password: "",
    email: "",
  });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setMessage("");
    try {
      const res = await fetch("http://localhost:8082/admin/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: formData.username,
          password: formData.password,
          email: formData.email,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setMessage(data.message || "Registration successful");
        setFormData({ username: "", password: "", email: "" });
        setActiveTab("login");
      } else {
        setMessage(data.message || "Registration failed");
      }
    } catch (err) {
      setMessage("Error connecting to server");
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage("");
    try {
      const res = await fetch("http://localhost:8082/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: formData.username,
          password: formData.password,
        }),
      });
      const data = await res.json();
      if (res.ok && data.token) {
        localStorage.setItem("token", data.token);
        setMessage("Login successful! Token saved.");
        setFormData({ username: "", password: "", email: "" });
        // Redirect to Admin Dashboard after login
        navigate("/admin/dashboard");
      } else {
        setMessage(data.message || "Login failed");
      }
    } catch (err) {
      setMessage("Error connecting to server");
    }
  };

  return (
    <div className="w-full max-w-sm mx-auto mt-14 p-6 bg-white shadow-lg rounded-lg text-center font-sans">
      <div className="flex justify-around mb-6">
        <button
          className={`px-5 py-2 rounded-md transition-colors duration-200 ${
            activeTab === "login"
              ? "bg-cyan-500 text-white"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          }`}
          onClick={() => setActiveTab("login")}
        >
          Login
        </button>
        <button
          className={`px-5 py-2 rounded-md transition-colors duration-200 ${
            activeTab === "register"
              ? "bg-cyan-500 text-white"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          }`}
          onClick={() => setActiveTab("register")}
        >
          Register
        </button>
      </div>

      {activeTab === "login" ? (
        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <input
            type="text"
            name="username"
            placeholder="Username"
            value={formData.username}
            onChange={handleChange}
            required
            className="px-4 py-2 border rounded-md focus:ring-2 focus:ring-cyan-400 focus:outline-none"
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
            className="px-4 py-2 border rounded-md focus:ring-2 focus:ring-cyan-400 focus:outline-none"
          />
          <button
            type="submit"
            className="bg-cyan-600 hover:bg-cyan-700 text-white py-2 rounded-md transition-colors"
          >
            Login
          </button>
        </form>
      ) : (
        <form onSubmit={handleRegister} className="flex flex-col gap-4">
          <input
            type="text"
            name="username"
            placeholder="Username"
            value={formData.username}
            onChange={handleChange}
            required
            className="px-4 py-2 border rounded-md focus:ring-2 focus:ring-cyan-400 focus:outline-none"
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
            className="px-4 py-2 border rounded-md focus:ring-2 focus:ring-cyan-400 focus:outline-none"
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
            className="px-4 py-2 border rounded-md focus:ring-2 focus:ring-cyan-400 focus:outline-none"
          />
          <button
            type="submit"
            className="bg-cyan-600 hover:bg-cyan-700 text-white py-2 rounded-md transition-colors"
          >
            Register
          </button>
        </form>
      )}

      {message && (
        <p className="mt-4 text-sm font-medium text-green-600">{message}</p>
      )}
    </div>
  );
};

export default AdminAuth;
