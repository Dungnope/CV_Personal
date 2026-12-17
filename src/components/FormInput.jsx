import { useState } from "react";

const FormInput = ({inputLabel, type, content, modifierList, transferTo, initialValue, isEdited}) => {
    const takeID = (e) => {
        let ID = e.currentTarget;
        while(ID.id === undefined || ID.id === ""){
            if(ID.id !== ""){
                break;
            }
            else ID = ID.parentNode;
        }
        return ID.id;
    }

    const [disableInput, changeStateInput] = useState(false);

    if(type === "date"){
        return (
        <>
            <section className="form--common">
                <label>
                    <span>From</span>
                    <input name="dateData" value={initialValue.from} type="date" onChange={(e) => {
                        let ID = takeID(e);
                        {/* modifierList change input data */}
                        modifierList(content.map(item => {
                            if(item.id === ID){
                                // let [year, month, day] = e.currentTarget.value.split('-');
                                return {...item, date: {...item.date, from: e.currentTarget.value}}
                            }
                            else return item;
                        }));
                    }}/>
                </label>
                <label>
                    <span style={{marginTop: '6px'}}>To</span>
                    <input disabled={disableInput} name="dateData" type="date" value={initialValue.to} onChange={(e) => {
                        let ID = takeID(e);
                        modifierList(content.map(item => {
                            if(item.id === ID){
                                // let [year, month, day] = e.currentTarget.value.split('-');
                                return {...item, date: {...item.date, to: e.currentTarget.value}}
                            }
                            else return item;
                        }));
                    }}/>
                </label>

                <label style={{marginTop: "12px", display:"inline-flex", alignItems: "center"}}>
                    <span>Still work/study?</span>
                    <input style={{width: "auto"}} type="checkbox" name="checkCurrentTimeStatus" onChange={(e) => {
                        let ID = takeID(e);
                        let nowDate = new Date();
                        let date = nowDate.toISOString().slice(0,10);
                        modifierList(content.map(item => {
                            if(item.id === ID && e.currentTarget.checked){
                                changeStateInput(true);
                                return {...item, date: {...item.date, to: date}}
                            }

                            else if (item.id === ID && !e.currentTarget.checked){
                                changeStateInput(false);
                                return {...item, date: {...item.date, to: date}}
                            }
                            else return item;
                        }));
                    }}/>
                </label>
            </section>
        </>
        )
    }
    else if(type === "text")
    {
        return(
                <section className="form--common">
                    <label>
                        {isEdited ? <span>{inputLabel}</span> : null}
                        <input onFocus={(e) => e.stopPropagation()} disabled={!isEdited} name="contentData" value={initialValue} type={type} onChange={(e) => {
                            let ID = takeID(e);
                            modifierList(content.map(item => {
                                if(item.id === ID){
                                    return {...item, [transferTo]: e.target.value};
                                }
                                else return item;
                            }));
                        }}/>
                    </label>
                </section>
        )
    }
    else if (type === "textList"){
        return (
            <section className="form--common">
                <label>
                    <span style={{margin: `0 8px 6px 0`, textDecoration: `none`, color: `var(--text-color)`}}>{inputLabel}</span>
                    <textarea name="descData" value={initialValue} className="FormList__detail_content" onChange={(e) => {
                        let ID = takeID(e);
                        modifierList(content.map(item => {
                            if(item.id === ID){
                                return {...item, highlights: e.currentTarget.value};
                            }
                            else return item;
                        }))
                    }}></textarea>
                </label>
            </section>
        )
    }
}

export {FormInput}