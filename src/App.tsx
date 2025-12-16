import { BrowserRouter, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import HomePage from "./components/HomePage";
import Template from "./components/Template";
import "./index.css";
import Description from "./components/Description";
import { DataProvider } from "./context/DataContext";
import Cart from "./components/Cart";
import { ToastContainer } from "react-toastify";
import Billing from "./components/Billing";
import SignIn from "./components/SignIn";
function App() {
  return (
    <DataProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="/template" element={<Template />} />
            <Route path="/description/:id" element={<Description />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/billing" element={<Billing />} />
            <Route path="/signin" element={<SignIn />} />
          </Route>
        </Routes>
      </BrowserRouter>
      <ToastContainer />
    </DataProvider>
  );
}

export default App;
