import { useEffect, useState } from 'react'
import {FormHeader, FormBody} from './components/Form.jsx'
import PreviewCV from './components/PreviewCV.jsx'
import './styels/App.css'
import { FormList } from './components/Form_utilities/FormList.jsx';

function App() {
  // heading form
  const [firstName, changeFirstName] = useState("");
  const [lastName, changeLastName] = useState("");
  const [email, changeEmail] = useState("");
  const [phone, changePhoneNumber] = useState("");
  const [address, changeAddress] = useState("");

  // body form

  //test use array for all sub form
  const [fullData, modifierFull] = useState([

  ]);

  console.log(fullData);
  return (
    <>
      <div className='main__container'>
        <div className='form__container'>
          <FormHeader
            changeFirstName={changeFirstName} 
            changeLastName={changeLastName}
            changeEmail={changeEmail}
            changePhoneNumber={changePhoneNumber}
            changeAddress={changeAddress}
          />

        <FormList dataList={fullData} nameOfClass={"Form-box"}>
          <FormBody titleSection={"Title"} content={fullData} modifierList={modifierFull}/>
        </FormList>
        <button className="Form__add--item" onClick={() =>
          modifierFull([...fullData, {id:Math.floor(Math.random() * Date.now()).toString(16)}])
        }>+</button>
        </div>
        <PreviewCV headerSection={{firstName, lastName, email, phone, address}}/>
      </div>
    </>
    
  )

}

export default App
