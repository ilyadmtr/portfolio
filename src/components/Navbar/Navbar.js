import React from 'react';
import {NavLink} from "react-router-dom";
import './style.scss';

const Navbar = ({theme, setTheme}) => {
    const handleThemeClick = ()=>setTheme(theme === 'dark' ? 'light' : 'dark');
    return (
        <header className='header'>
            <h1 className='logo'><NavLink to={'about'}>ilyadmtr.</NavLink></h1>
            <nav className='header__nav'>
                <ul className='header__list-item'>
                    <li className='header__item'></li>
                    <li className='header__item'><CustomNavLink to={'about'}>about</CustomNavLink></li>
                    <li className='header__item'><CustomNavLink to={'works'}>works</CustomNavLink></li>
                    <li className='header__item'><CustomNavLink to={'resume'}>resume</CustomNavLink></li>
                    <li className='header__item'><CustomNavLink to={'contact'}>contact</CustomNavLink></li>
                </ul>
            </nav>
            <div className="header__theme-box" onClick={handleThemeClick}>
                <input id="toggle" className="toggle" type="checkbox"/>
                <span>Switch {theme === 'dark' ? 'light' : 'dark'}</span>
            </div>
        </header>
    );
};

const CustomNavLink = ({href, children, ...props})=>{
    const path = window.location.pathname;
    return(
        <NavLink to={href} className={path === href ? 'active' : ''} {...props}>{children}</NavLink>
    )
}
export default Navbar;