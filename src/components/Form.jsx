import { useState } from "react";
import '../styels/Form.css'
import { FormList } from "./Form_utilities/FormList";
import { changeData } from "../utilities";
import { FormInput } from "./Form_utilities/FormInput";

const FormHeader = (props) => {
    const {changeFirstName, changeLastName, changeEmail, changePhoneNumber, changeAddress, changeDescription} = props;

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
                        <input id="emailForm" type="email" placeholder="someone@mail..." onChange={(e) => changeData(e.target.value, changeEmail)}/>
                    </label>
                </section>

                <section className="form--common Form__phone">
                    <label htmlFor="phoneForm">
                        <span>Contact Number</span>
                        <input type="tel" id="phoneForm" placeholder="0984221..." onChange={(e) => changeData(e.target.value, changePhoneNumber)}/>
                    </label>
                </section>

                <section className="form--common Form__address">
                    <label htmlFor="addressForm">
                        <span>Address</span>
                        <input type="tel" id="addressForm" placeholder="Name" onChange={(e) => changeData(e.target.value, changeAddress)}/>
                    </label>
                </section>

                <section className="form--common Form__address">
                    <label htmlFor="descForm">
                        <span>Description</span>
                        <textarea id="descForm" className="FormList__detail_content" onChange={(e) => {
                            changeData(e.target.value, changeDescription);
                        }}></textarea>    
                    </label>
                </section>
                
                <button className="Form__Btn--submit" type="submit">Submit data</button>
            </form>
        </>
    )
}

const FormBody = ({titleSection, content, modifierList, inputLabel}) => {
    const handleSubmit = (e) => {
        e.preventDefault();
    }

    return(
        <>
            <form onSubmit={(e) => handleSubmit(e)} className="Form Form__identical">
                <p className="Form__identical--titleHeading">{titleSection}</p>
                {/* use child to add component inside component */}
                {content.map((item, idx) => {
                    return (
                        <div key={item.id} className={"Form__identical--info"} id={item.id}>
                            <FormInput inputLabel={inputLabel[0]} modifierList={modifierList} content={content} type={"text"} transferTo={"title"} initialValue={item.title}/>
                            <FormInput inputLabel={inputLabel[1]} modifierList={modifierList} content={content} type={"text"} transferTo={"institution"} initialValue={item.institution}/>
                            <FormInput inputLabel={""} modifierList={modifierList} content={content} type={"date"} initialValue={item.date}/>
                            <FormInput inputLabel={inputLabel[2]} modifierList={modifierList} content={content} type={"textList"} initialValue={item.highlights}/>
                        </div>
                        )
                    })
                }

                {/* modifierList add new blank form */}
                <button className="Form__add--item" type="button"
                onClick={
                    () => modifierList([...content,
                    {title:"", institution:"", date:{from:"", to: ""}, highlights: "", id: Math.floor(Math.random() * Date.now()).toString(16)}])}>+</button>
                <button className="Form__Btn--submit" type="submit">Submit data</button>
            </form>
        </>
    )
}

export {FormHeader, FormBody}
