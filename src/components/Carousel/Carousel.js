import React, {useState} from 'react';
import './style.scss';
import ArrowLeft from "../../assets/icons/ArrowLeft";
import ArrowRight from "../../assets/icons/ArrowRight";

const Carousel = ({children, theme}) => {
    let [position, setPosition] = useState(0);
    const [styles, setStyles] = useState(null)


    const handlePrevClick = ()=>{
        const itemsLeft = Math.abs(position) / 468;
        setPosition(position+= itemsLeft >= 1 ? 486 : itemsLeft*468);
        setStyles({transform: `translateX(${position}px)`})
    }
    const handleNextClick = ()=>{
        const itemsLeft = 3 - (Math.abs(position) + 2.16 * 468)/468;
        setPosition(position-= itemsLeft >= 1 ? 486 : itemsLeft*468);
        setStyles({transform: `translateX(${position}px)`})
    }
    return (
        <>
            <div className="carousel-buttons">
                <button className={`btn-prev`} onClick={handlePrevClick}><ArrowLeft disable={position === 0} theme={theme}/></button>
                <button className={`btn-next`} onClick={handleNextClick}><ArrowRight disable={position <= -0.8*468} theme={theme}/></button>
            </div>
            <div className="carousel">
                <div className="carousel-track" style={styles}>
                    {children}
                </div>
            </div>
        </>
    );
};

export default Carousel;