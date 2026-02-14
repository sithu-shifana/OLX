import { Routes, Route } from "react-router-dom";

import HomePage from "./pages/HomePage";
import PostAdPage from "./pages/PostAdPage";
import LoginPage from "./pages/loginPages/LoginPage";
import PhoneLogin from "./pages/loginPages/PhoneLogin";
import PhoneOtp from "./pages/loginPages/PhoneOtp";
import EmailLogin from "./pages/loginPages/EmailLogin";
import EmailOtp from "./pages/loginPages/EmailOtp";
import SetPassword from "./pages/loginPages/SetPassword";

import ProtectedRoute from "./components/ProtectedRoute";
import Navbar from "./components/Navbar";
import ProductDetailPage from "./components/ProductDetailPage";
import EnterName from "./pages/loginPages/EnterName";
import MyAdsPage from "./components/MyadsPage";
import EditAdPage from "./pages/EditAdPage";
import SecondNavbar from "./components/SecondNabar";
import Footer from "./components/Footer";
function App() {
  return (
    <div className="app">
      <Navbar />
      <SecondNavbar/>

      <Routes>
        <Route path="/" element={<HomePage />} />

        <Route
          path="/post-ad"
          element={
            <ProtectedRoute>
              <PostAdPage />
            </ProtectedRoute>
          }
        />

        <Route path="/product/:id" element={<ProductDetailPage />} />

        {/* Login Flow */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/phone-login" element={<PhoneLogin />} />
        <Route path="/phone-otp" element={<PhoneOtp />} />
        <Route path="/email-login" element={<EmailLogin />} />
        <Route path="/email-otp" element={<EmailOtp />} />
        <Route path="/set-password" element={<SetPassword />} />
        <Route path="/enter-name" element={<EnterName />} />
        <Route path="/my-ads" element={<MyAdsPage />} />
        <Route path="/post-ad" element={<PostAdPage />} />
        <Route path="/edit-ad/:id" element={<EditAdPage />} />

      </Routes>
      <Footer/>
    </div>
  );
}

export default App;
