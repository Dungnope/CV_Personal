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
    else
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
}

export {FormInput}