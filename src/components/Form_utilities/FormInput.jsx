const FormInput = ({inputLabel, type, content, modifierList}) => {
    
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

    if(type === "date"){
        return (
        <>
            <section className="form--common">
                <label>
                    <span>From</span>
                    <input type="date" onChange={(e) => {
                        let ID = takeID(e);
                        {/* modifierList change input data */}
                        modifierList(content.map(item => {
                            if(item.id === ID){
                                return {...item, date: {...item.date, from: e.currentTarget.value}}
                            }
                            else return item;
                        }));
                    }}/>
                </label>
                <label>
                    <span style={{marginTop: '4px'}}>To</span>
                    <input type="date" onChange={(e) => {
                        let ID = takeID(e);
                        modifierList(content.map(item => {
                            if(item.id === ID){
                                return {...item, date: {...item.date, to: e.currentTarget.value}}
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
                        <input type={type} onChange={(e) => {
                            let ID = takeID(e);
                            modifierList(content.map(item => {
                                if(item.id === ID){
                                    return {...item, [inputLabel.toLowerCase()]: e.target.value};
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
                <textarea className="FormList__detail_content" onChange={(e) => {
                    let ID = takeID(e);
                    modifierList(content.map(item => {
                        if(item.id === ID){
                            let temp = e.currentTarget.value.split("\n"); //split to array for highlights
                            console.log(item.highlights);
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