import React from 'react';

const ArrowLeft = ({disable, theme}) => {
    return (
        <svg width="32" height="32" viewBox="0 0 32 32" {...disable ? {strokeOpacity: '0.2'} : null} fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12.76 7.90668L4.66668 16L12.76 24.0933"  {...theme === 'light' ?  {stroke: "#000201"} : {stroke:"#FFFCF5"}}  strokeWidth="2" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M27.3333 16H4.89331" {...theme === 'light' ?  {stroke: "#000201"} : {stroke:"#FFFCF5"}}  strokeWidth="2" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
    );
};

export default ArrowLeft;