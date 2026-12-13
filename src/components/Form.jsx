import { Fragment, useState,  } from "react";
import '../styels/Form.css'
import { changeData } from "../utilities";
import { FormInput } from "./Form_utilities/FormInput";
import {ChevronUp, Edit, Save, SaveCheck, Trash } from "lucide-react";

const FormHeader = ({content, changeGeneralInfor}) => {
    const handleSubmit = (e) => {
        e.preventDefault();
    }

    const [collapseForm, setCollapseForm] = useState(true);

    return(
        <>
            <form onSubmit={(e) => handleSubmit(e)} className="Form Form__personal">
                <div className="Form__collapse">
                    <p>General information</p>
                    <ChevronUp style={collapseForm ? {transform: 'rotateZ(0)'} : {transform: 'rotateZ(180deg)'}} className="Form__collapse--icon" onClick={() => setCollapseForm(!collapseForm)}/>
                </div>
                {!collapseForm ? <section className="form--common Form__name">
                    <label htmlFor="firstName">
                        <span>First name</span>
                        <input value={content.firstName.data} type="text" id="firstName" onChange={e => changeGeneralInfor({...content, firstName: {...content.firstName, data: e.target.value}})}/>
                    </label>

                    <label htmlFor="lastName">
                        <span>Last name</span>
                        <input value={content.lastName.data} type="text" id="lastName" onChange={e => changeGeneralInfor({...content, lastName: {...content.lastName, data: e.target.value}})}/>
                    </label>
                </section> : null}

                {!collapseForm ? Object.entries(content).slice(2).map(data => {
                    let [key, property] = [data[0], data[1]];

                    return (
                        <Fragment key={property.id}>
                            <section className="form--common">
                                <label htmlFor={`${key}Form`}>
                                    <span>{key.charAt(0).toUpperCase()+key.slice(1)}</span> {/* uppercase first letter */}
                                    {data[0] !== "description" ?
                                    <input value={property.data} type="tel" id={`${key}Form`} onChange={e => changeGeneralInfor({...content, [key]: {...content[key], data: e.target.value}})}/>
                                     :
                                    <textarea  id={`${key}Form`} value={property.data}
                                    className="FormList__detail_content"
                                    onChange={e => changeGeneralInfor({...content, [key]: {...content[key], data: e.target.value}})}
                                    >
                                    </textarea>
                                    }
                                </label>
                            </section>
                        </Fragment>
                    )
                }) : null}
                {/* <button className="Form__Btn--submit" type="submit">Submit data</button> */}
            </form>
        </>
    )
}

const FormIdentical = ({item, modifierList, content, inputLabel}) => {
    const [editData, changeEditData] = useState(false);
    return(
        <div className="Form__identical--info" tabIndex={-1} id={item.id} style={!editData ? {rowGap: "2px"}: null}>
            <div title="delete, edit, save data" className="icon__interact--box">
                <Trash size={20} className="icon__interact" onClick={() => {
                    modifierList(content.filter(dataContent => dataContent.id !== item.id));
                }}/>

                <Edit size={20} color="red" className="icon__interact" 
                    onClick={(e) => {changeEditData(true);}}
                />

                <SaveCheck size={20} color="green" className="icon__interact" 
                    onClick={(e) => {changeEditData(false);}}
                />
            </div>
            <FormInput isEdited={editData} inputLabel={inputLabel[0]} modifierList={modifierList} content={content} type={"text"} transferTo={"title"} initialValue={item.title}/>
            { editData ? //if want to edit
                <>
                    <FormInput isEdited={editData} inputLabel={inputLabel[1]} modifierList={modifierList} content={content} type={"text"} transferTo={"institution"} initialValue={item.institution}/>
                    <FormInput inputLabel={""} modifierList={modifierList} content={content} type={"date"} initialValue={item.date}/>
                    <FormInput inputLabel={inputLabel[2]} modifierList={modifierList} content={content} type={"textList"} initialValue={item.highlights}/> 
                </>
                : null
            }
        </div>
    )
}

const FormBody = ({titleSection, content, modifierList, inputLabel}) => {

    const [collapseForm, setCollapseForm] = useState(false);
    return(
        <>
            <form onSubmit={(e) => e.preventDefault()} className="Form Form__identical">
                <div className="Form__collapse">
                    <p className="Form__identical--titleHeading">{titleSection}</p>
                    <ChevronUp style={collapseForm ? {transform: 'rotateZ(0)'} : {transform: 'rotateZ(180deg)'}} className="Form__collapse--icon" onClick={() => setCollapseForm(!collapseForm)}/>
                </div>
                {/* use child to add component inside component */}
                
                    {!collapseForm ? content.map((item, idx) => {
                        return (
                            <Fragment key={item.id}>
                                <FormIdentical item={item} modifierList={modifierList} content={content} inputLabel={inputLabel}/>
                            </Fragment>
                        )
                    }) : null
                }

                {/* modifierList add new blank form */}
                <button className="Form__add--item" type="button"
                    onClick={
                        () => {modifierList([...content,
                        {title:"", institution:"", date:{from:"", to: ""}, highlights: "", id:Math.floor(Math.random() * Date.now()).toString(16)}])
                        collapseForm ? setCollapseForm(!collapseForm) : null
                    }
                    }>
                    +
                </button>
                {/* <button className="Form__Btn--submit" type="submit">Submit data</button> */}
            </form>
        </>
    )
}

const FormListData = ({titleSection, content, modifierList, inputLabel}) =>{
    const [collapseForm, setCollapseForm] = useState(false);
    return (
            <form onSubmit={(e) => e.preventDefault()} className="Form Form__identical">
                <div className="Form__collapse">
                    <p className="Form__identical--titleHeading">{titleSection}</p>
                    <ChevronUp style={collapseForm ? {transform: 'rotateZ(0)'} : {transform: 'rotateZ(180deg)'}} className="Form__collapse--icon" onClick={() => setCollapseForm(!collapseForm)}/>
                </div>
                {/* use child to add component inside component */}
                    {!collapseForm ?
                        <div id={content[0].id}  tabIndex={-1}>
                            <FormInput initialValue={content[0].highlights} type={"textList"} content={content} modifierList={modifierList}/>
                        </div> : null
                    }
                {/* <button className="Form__Btn--submit" type="submit">Submit data</button> */}
            </form>
    )
}
export {FormHeader, FormBody, FormListData}
