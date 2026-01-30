import React from "react";
import { Route, Routes, BrowserRouter } from "react-router-dom";
import Navbar from "./components/Navbar";
import Html from "./pages/Html";
import Css from "./pages/Css";
import JavaScript from "./pages/Javascript";

export default function App() {
    return(
        <BrowserRouter>
            <Navbar/>

            <Routes>
                <Route path="/html" element={<Html/>}/>
                <Route path="/css" element={<Css/>}/>
                <Route path="/javascript" element={<JavaScript/>}/>
            </Routes>
        </BrowserRouter>
    )
}