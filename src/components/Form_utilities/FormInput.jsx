const FormInput = ({inputLabel, type}) => {
    if(type === "date"){
        return (
        <>
            <section className="form--common">
                <label>
                    <span>From</span>
                    <input type="date"/>
                </label>
                <label>
                    <span>To</span>
                    <input type="date"/>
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
                        <input type={type}/>
                    </label>
                </section>
            </>
        )
    }
}

export {FormInput}