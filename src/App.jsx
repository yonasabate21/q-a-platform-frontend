// import React from 'react'
// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import './App.css'
// import Header from './components/Header/Header'
// import Footer from './components/Footer/Footer'
// import Register from './pages/Register/Register'
// import Login from './pages/Login/Login'
// import AskQuestion from './pages/AskQuestion/AskQuestion';
// import QuestionDetail from './pages/QuestionDetail/QuestionDetail';
// import HomePage from './pages/Home/Home';
// import QuestionList from './components/QuestionList/QuestionList';
// import AnswerList from './components/AnswerList/AnswerList';
// import AuthProvider, { AuthContext } from './context/AuthContext';

// function App() {
  

//   return (
//     <>
//     <Header/>
    
//       <AuthProvider>
//           <Routes>
//           <Route path="/login" element={<Login />} />
//           <Route path="/register" element={<Register />} />
//           <Route path="/" element={<HomePage />} />
//           <Route path="/ask-question" element={<AskQuestion />} />
//           <Route path="/question/:id" element={<QuestionDetail />} />
//         </Routes>
    
//    {/* <AskQuestion/>
//    <QuestionDetail/>
//    <HomePage/>
//     <Login/> */}
//     <QuestionList/>
//     <AnswerList/>
//     <AuthContext/>
//       </AuthProvider>
//     <Footer/>
//     </>
//   )
// }

// export default App
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import AuthProvider from "./context/AuthContext";

import Home from "./pages/Home/Home";
import AskQuestion from "./pages/AskQuestion/AskQuestion";
import QuestionDetail from "./pages/QuestionDetail/QuestionDetail";
import Login from "./pages/Login/Login";
import Register from "./pages/Register/Register";
import How from "./pages/How/How";

import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";

function App() {
  return (
    <AuthProvider> {/* ✅ MUST wrap everything */}
      
        <Header />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/ask-question" element={<AskQuestion />} />
          <Route path="/question/:id" element={<QuestionDetail />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/how" element={<How />} />
        </Routes>

        <Footer />
      
    </AuthProvider>
  );
}

export default App;
