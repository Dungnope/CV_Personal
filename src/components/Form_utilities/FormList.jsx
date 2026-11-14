import { Fragment, useState } from "react";

const FormList = ({children, dataList}) => {
    return (
        <>
            {/* use child to add component inside component */}
            {dataList.map((item, idx) => (
                <div key={item.id} className="Form__identical--info" id={item.id}>
                    {children}
                </div>
            ))}
        </>
    )
}

export {FormList}