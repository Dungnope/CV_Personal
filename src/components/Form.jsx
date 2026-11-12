import { useState } from "react";
import '../styels/Form.css'
import { FormInput } from "./Form_utilities/FormInput";
import { FormList } from "./Form_utilities/FormList";

const FormHeader = (props) => {
    const {changeFirstName, changeLastName, changeEmail, changePhoneNumber, changeAddress} = props;
    const changeData = (data, fn) => {
        fn(data);
    }

    const handleSubmit = (e) => {
        e.preventDefault();
    }

    return(
        <>
            <form onSubmit={(e) => handleSubmit(e)} className="Form Form__personal">
                <p>General information</p>
                <section className="Form__name">
                    <label htmlFor="firstName">
                        <span>First name</span>
                        <input type="text" id="firstName" placeholder="firstname" onChange={(e) => changeData(e.target.value, changeFirstName)}/>
                    </label>

                    <label htmlFor="lastName">
                        <span>Last name</span>
                        <input type="text" id="lastName" placeholder="lastname" onChange={(e) => changeData(e.target.value, changeLastName)}/>
                    </label>
                </section>
                            
                <section className="form--common Form__email">
                    <label htmlFor="emailForm">
                        <span>Email</span>
                        <input id="emailForm" type="email" placeholder="Phone" onChange={(e) => changeData(e.target.value, changeEmail)}/>
                    </label>
                </section>

                <section className="form--common Form__phone">
                    <label htmlFor="phoneForm">
                        <span>Contact Number</span>
                        <input type="tel" id="phoneForm" placeholder="Name"onChange={(e) => changeData(e.target.value, changePhoneNumber)}/>
                    </label>
                </section>

                <section className="form--common Form__address">
                    <label htmlFor="addressForm">
                        <span>Address</span>
                        <input type="tel" id="addressForm" placeholder="Name"onChange={(e) => changeData(e.target.value, changeAddress)}/>
                    </label>
                </section>   
                <button className="Form__Btn--submit" type="submit">Submit data</button>
            </form>
        </>
    )
}

const FormBody = (props) => {
    const {titleSection, content} = props;
    const changeData = (data, fn) => {
        fn(data);
    }

    const handleSubmit = (e) => {
        e.preventDefault();
    }

    return(
        <>
            <form onSubmit={(e) => handleSubmit(e)} className="Form Form__identical">
                <p className="Form__identical--titleHeading">{titleSection}</p>
                
                <FormInput inputLabel={"Title"} type={"text"}/>
                <FormInput inputLabel={"Company"} type={"text"}/>
                <FormInput inputLabel={"Date"} type={"date"}/>
                <FormList />

                <button className="Form__Btn--submit" type="submit">Submit data</button>
            </form>
        </>
    )
}

export { FormHeader, FormBody}