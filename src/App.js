import './App.scss';
import React from "react";
import {
    Route, Routes
} from 'react-router-dom';
import About from "./pages/about/About";
import Works from "./pages/works/Works";
import Resume from "./pages/resume/Resume";
import Contact from "./pages/contact/Contact";
import Navbar from "./components/Navbar/Navbar";
import './styles/reset.css';
import {useTheme} from "./hooks/useTheme";


function App() {
    const {theme, setTheme} = useTheme();
    return (
        <div className='container'>
            <Navbar theme={theme} setTheme={setTheme}/>
            <Routes>
                <Route path="/about" element={<About/>}/>
                <Route path="/works" element={<Works theme={theme}/>}/>
                <Route path="/resume" element={<Resume/>}/>
                <Route path="/contact" element={<Contact/>}/>
            </Routes>
        </div>
    );
}

export default App;
