import { useState } from "react";
import '../styels/Form.css'
import { FormList } from "./Form_utilities/FormList";
import { changeData } from "../utilities";
import { FormInput } from "./Form_utilities/FormInput";

const FormHeader = (props) => {
    const {changeFirstName, changeLastName, changeEmail, changePhoneNumber, changeAddress} = props;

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

class workingExperience{
    constructor(title, institution, date){
        this.title = title;
        this.institution = institution;
        this.date = date;
        this.id = Math.floor(Math.random() * Date.now()).toString(16);
    }
}

    

const FormBody = ({titleSection, content, modifierList}) => {
    const [otherContent, changeContent] = useState([
        new workingExperience("", "", {from:"", to: ""})
    ]);

    console.log(otherContent);

    const handleSubmit = (e) => {
        e.preventDefault();
    }

    return(
        <>
            <form onSubmit={(e) => handleSubmit(e)} className="Form Form__identical">
                <p className="Form__identical--titleHeading">{titleSection}</p>
                    <FormList dataList = {otherContent} nameOfClass={"Form__identical--info"}>
                        <FormInput inputLabel={"Title"} modifierList={changeContent} content={otherContent} type={"text"}/>
                        <FormInput inputLabel={"Institution"} modifierList={changeContent} content={otherContent} type={"text"}/>
                        <FormInput inputLabel={""} modifierList={changeContent} content={otherContent} type={"date"}/>
                    </FormList>
                {/* modifierList add new blank form */}
                <button className="Form__add--item" onClick={() => changeContent([...otherContent, new workingExperience("", "", {from:"", to: ""})])}>+</button>
                <button className="Form__Btn--submit" type="submit">Submit data</button>
            </form>
        </>
    )
}

export { FormHeader, FormBody}
