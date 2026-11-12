import { useState } from "react";

const AddItem = ({addItemToList}) => {
    return (
        <>
            <button className="Form__add--item" onClick={() => addItemToList("")}>+</button>
        </>
    )
}


const FormList = ({listItems}) => {
    const [list, changeList] = useState([]);

    const addItemToList = (newItem) => {
        let generateID = Math.floor(Math.random() * Math.floor(Math.random() * Date.now())).toString(4).slice(0, 8);
        changeList([...list, {id: generateID, content:""}]);
    }

    return (
        <>
            <ul className="FormList">
                <p>Responsibilities and duties</p>
                {list.map(item => (
                    <li key={item.id}>{item.id}</li>
                ))}
            </ul>
            <AddItem addItemToList={addItemToList}/>
        </>
    )
}

export {FormList}