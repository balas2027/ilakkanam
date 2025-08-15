
// import { Routes, Route } from "react-router-dom";
// import Navbar from "./components/Navbar";
// import Footer from "./components/Footer";
// import About from "./components/About/About";
// import Services from "./components/Services/Services";
// import Contactus from "./components/ContctUs/Contactus";
// import Gallery from "./components/Gallery/Gallery";
// import Home from "./components/Home/Home";
// import Internships from "./components/Internship/Internship";
// import Products from "./components/Products/Products";
// import InternshipForm from "./components/Internship/Internshipform";
// import CertificateVerification from './components/CertificateVerification';
// import NotFound from "./NotFound";
// import "./App.css";

// // Layout component for pages with Navbar and Footer
// const Layout = ({ children }) => (
//   <>
//     <Navbar />
//     <div className="main-content">{children}</div>
//     <Footer />
//   </>
// );

// function App() {
//   return (
//     <Routes>
//       {/* Pages wrapped with Navbar & Footer */}
//       <Route path="/" element={<Layout><Home /></Layout>} />
//       <Route path="/about" element={<Layout><About /></Layout>} />
//       <Route path="/products" element={<Layout><Products /></Layout>} />
//       <Route path="/services" element={<Layout><Services /></Layout>} />
//       <Route path="/careers" element={<Layout><Internships /></Layout>} />
//       <Route path="/gallery" element={<Layout><Gallery /></Layout>} />
//       <Route path="/contactus" element={<Layout><Contactus /></Layout>} />
//       <Route path="/internship_apply" element={<Layout><InternshipForm /></Layout>} />
//       <Route path="/verify_certificate" element={<Layout><CertificateVerification /></Layout>} />

//       {/* NotFound - no navbar/footer */}
//       <Route path="*" element={<NotFound />} />
//     </Routes>
//   );
// }

// export default App;

import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import About from "./components/About/About";
import Services from "./components/Services/Services";
import Contactus from "./components/ContctUs/Contactus";
import Gallery from "./components/Gallery/Gallery";
import Home from "./components/Home/Home";
import Internships from "./components/Internship/Internship";
import Products from "./components/Products/Products";
import InternshipForm from "./components/Internship/Internshipform";
import CertificateVerification from './components/CertificateVerification';
import NotFound from "./NotFound";
import LoginPage from "./components/LoginPage"; // ⬅️ add this
import AddCertificate from "./components/AddCertificate"; // ⬅️ add this
import "./App.css";

// Layout for pages with Navbar and Footer
const Layout = ({ children }) => (
  <>
    <Navbar />
    <div className="main-content">{children}</div>
    <Footer />
  </>
);

function App() {
  return (
    <Routes>
      {/* Pages wrapped with Navbar & Footer */}
      <Route path="/" element={<Layout><Home /></Layout>} />
      <Route path="/about" element={<Layout><About /></Layout>} />
      <Route path="/products" element={<Layout><Products /></Layout>} />
      <Route path="/services" element={<Layout><Services /></Layout>} />
      <Route path="/careers" element={<Layout><Internships /></Layout>} />
      <Route path="/gallery" element={<Layout><Gallery /></Layout>} />
      <Route path="/contactus" element={<Layout><Contactus /></Layout>} />
      <Route path="/internship_apply" element={<Layout><InternshipForm /></Layout>} />
      <Route path="/verify_certificate" element={<Layout><CertificateVerification /></Layout>} />

      {/* Login & Add Certificate (No Navbar/Footer) */}
      <Route path="/admin" element={<LoginPage />} />
      <Route path="/admin/add-certificate" element={<AddCertificate />} />

      {/* 404 Page */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;
