import { useState } from "react";

const FormInput = ({inputLabel, type, content, modifierList, transferTo}) => {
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

    const [currentData, updateData] = useState("");
    const [currentDate, updateDate] = useState("");

    if(type === "date"){
        return (
        <>
            <section className="form--common">
                <label>
                    <span>From</span>
                    <input name="dateData" type="date" onChange={(e) => {
                        let ID = takeID(e);
                        {/* modifierList change input data */}
                        modifierList(content.map(item => {
                            if(item.id === ID){
                                let [year, month, day] = e.currentTarget.value.split('-');
                                return {...item, date: {...item.date, from: `${month}/${year}`}}
                            }
                            else return item;
                        }));
                    }}/>
                </label>
                <label>
                    <span style={{marginTop: '6px'}}>To</span>
                    <input name="dateData" type="date" value={currentDate} onChange={(e) => {
                        let ID = takeID(e);
                        modifierList(content.map(item => {
                            if(item.id === ID){
                                console.log(item.date.to);
                                let [year, month, day] = e.currentTarget.value.split('-');
                                updateDate(e.currentTarget.value);
                                return {...item, date: {...item.date, to: `${month}/${year}`}}
                            }
                            else return item;
                        }));
                    }}/>
                </label>

                <label style={{marginTop: "12px", display:"flex", alignItems: "center"}}>
                    <span>Still work/study?</span>
                    <input style={{width: "auto"}} type="checkbox" name="checkCurrentTimeStatus" onChange={(e) => {
                        let ID = takeID(e);
                        modifierList(content.map(item => {
                            if(item.id === ID && e.currentTarget.checked){
                                return {...item, date: {...item.date, to: `Present`}}
                            }
                            else if (item.id === ID && !e.currentTarget.checked){
                                let [year, month, day] = currentDate.split('-');
                                return {...item, date: {...item.date, to: `${month}/${year}`}}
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
            <>
                <section className="form--common">
                    <label>
                        <span>{inputLabel}</span>
                        <input name="contentData" value={currentData} type={type} onChange={(e) => {
                            let ID = takeID(e);
                            modifierList(content.map(item => {
                                if(item.id === ID){
                                    updateData(e.currentTarget.value);
                                    return {...item, [transferTo]: e.target.value};
                                }
                                else return item;
                            }));
                        }}/>
                    </label>
                </section>
            </>
        )
    }
    else if (type === "textList"){
        return (
            <div className="form--common">
                <p style={{margin: `0 8px 6px 0`, textDecoration: `none`}}>{inputLabel}</p>
                <textarea name="descData" value={currentData} className="FormList__detail_content" onChange={(e) => {
                    let ID = takeID(e);
                    modifierList(content.map(item => {
                        if(item.id === ID){
                            let temp = e.currentTarget.value.split("\n"); //split to array for highlights
                            updateData( e.currentTarget.value);
                            return {...item, highlights: temp};
                        }
                        else return item;
                    }))
                }}></textarea>
            </div>
        )
    }
}

export {FormInput}