import React, { Suspense, lazy } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Help from "./components/Help";
import Contact from "./components/Contact";
import TemplateGallery from "./components/TemplateGallery";
import DragDrop from "./pages/drag_drop";
import BussinessTemp from "./components/business_temp";
import Education from "./components/education_temp";
import Ecommerce from "./components/EcommerceTemplates";
import Blog from "./components/BlogTemplates";
import Portfolio from "./components/portpolio";
import AIgenrater from "./components/ai_generator";
import Publish from "./components/publish"
import CustomizeTemplate from "./components/CustomizeTemplate";

// Lazy loading for performance optimization
const Home = lazy(() => import("./pages/Home"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const DragDropEditor = lazy(() => import("./components/DragDropEditor"));
const TemplateSelector = lazy(() => import("./components/TemplateSelector"));
const TemplateViewer = lazy(() => import("./pages/TemplateViewer"));
const CodeExporter = lazy(() => import("./components/CodeExporter"));
const Login = lazy(() => import("./components/Login"));
const Signup = lazy(() => import("./components/Signup"));

function App() {
  return (
    <Router>
      <Navbar />
      <Suspense fallback={<div className="loading">Loading...</div>}>
        <Routes>
          {/* Main Pages */}
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/editor" element={<DragDropEditor />} />
          <Route path="/export" element={<CodeExporter />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/builder" element={<DragDrop />} />
          <Route path="/Bussinesstemp" element={<BussinessTemp />} />
          <Route path="/Port" element={<Portfolio />} />
          <Route path="/Ecomm" element={<Ecommerce />} />
          <Route path="/Help" element={<Help />} />
          <Route path="/Contact" element={<Contact/>} />
          <Route path="/Blog" element={<Blog />} />
          <Route path="/AIgenrate" element={<AIgenrater />} />
          <Route path="/EDU" element={<Education />} />
          <Route path="/customize/:folder" element={<CustomizeTemplate />} />
          {/* Template Gallery */}
          <Route path="/templates" element={<TemplateGallery />} />
          <Route path="/publish" element={<Publish />} />

          {/* Dynamic Template Selection */}
          <Route path="/templates/:category" element={<TemplateSelector />} />
          {/* Specific Template Viewer */}
          <Route path="/templates/:category/:templateName" element={<TemplateViewer />} />
        </Routes>
      </Suspense>
      <Footer />
    </Router>
  );
}

export default App;
