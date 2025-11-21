import React from 'react';
import {ErrorMessage, Field, Formik, useFormik} from "formik";
import './style.scss';

const ContactForm = () => {
    const validate = values => {
        const errors = {};
        if(!values.firstName){
            errors.firstName = "Required";
        } else if(values.firstName.length > 15){
            errors.firstName = "Must be 15 characters or less";
        }

        if(!values.lastName){
            errors.lastName = "Required";
        } else if(values.lastName.length > 20){
            errors.lastName = "Must be 20 characters or less";
        }

        if(!values.email){
            errors.email = "Required";
        } else if(!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i.test(values.email)){
            errors.email = "Invalid email address";
        }

        if(!values.message){
            errors.message = "Required";
        } else if(values.message.length < 30){
            errors.message = "Must be 30 characters or more";
        }
        return errors;
    }
    return (
        <Formik
            initialValues={{
            firstName: '',
            lastName: '',
            email: '',
            message: '',
        }}
            validate={validate}
            onSubmit={values => {
                alert(JSON.stringify(values, null, 2))
            }}
        >
            {formik => (<form onSubmit={formik.handleSubmit} className="contact-form">
                <div className="contact-form__initials">
                    <div className="contact-form__first-name">
                        <div className="errors-labels"><label htmlFor="firstName">First name</label> <div className='error-message'><ErrorMessage name='firstName'/></div></div>
                        <Field type="text" name="firstName" placeholder="Enter your first name"/>
                    </div>
                    <div className="contact-form__last-name">
                        <div className="errors-labels"><label htmlFor="lastName">Last name</label> <div className='error-message'><ErrorMessage name='lastName'/></div></div>
                        <Field type="text" name="lastName" placeholder="Enter your second name"/>
                    </div>
                </div>
                <div className="errors-labels"><label htmlFor="email">Email</label> <div className='error-message'><ErrorMessage className='error-message' name='email'/></div></div>
                <Field type="email" name="email" placeholder="Enter your email"/>
                <div className="errors-labels"><label htmlFor="message">Message</label><div className='error-message'><ErrorMessage name='message'/></div></div>
                <Field name="message" as="textarea" placeholder="Anything I can help? Let me know"/>
                <button type="submit" className="btn-submit">Submit</button>
            </form>)
            }
        </Formik>
    );
};

export default ContactForm;