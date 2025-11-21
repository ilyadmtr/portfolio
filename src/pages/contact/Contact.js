import React from 'react';
import ContactForm from "../../components/ContactForm/ContactForm";
import './style.scss';

const Contact = () => {
    return (
        <div className='contact-page page'>
            <div className="contact-page__title title">
                <h2>Contact</h2>
                <p>Let’s Chat!</p>
            </div>
            <ContactForm/>
        </div>
    );
};

export default Contact;