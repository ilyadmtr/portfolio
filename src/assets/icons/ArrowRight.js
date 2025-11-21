import React from 'react';

const ArrowRight = ({disable, theme}) => {
    return (
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" {...disable ? {strokeOpacity: '0.2'} : null} xmlns="http://www.w3.org/2000/svg">
            <path d="M19.24 7.90668L27.3333 16L19.24 24.0933" {...theme === 'light' ?  {stroke: "#000201"} : {stroke:"#FFFCF5"}} strokeWidth="2" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M4.66669 16H27.1067" {...theme === 'light' ?  {stroke: "#000201"} : {stroke:"#FFFCF5"}} strokeWidth="2" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
    );
};

export default ArrowRight;