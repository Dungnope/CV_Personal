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
  const [description, changeDescription] = useState("");

  // body form
  const [workingExperience, modifierWorking] = useState([]);
  const [Education, modifierEducation] = useState([]);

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
            changeDescription={changeDescription}
          />

          <FormBody 
            titleSection={"Experience"} 
            content={workingExperience} modifierList={modifierWorking} 
            inputLabel={["Job title", "Company", "Responsibilities"]} //keep label in this order
          />
          
          <FormBody 
            titleSection={"Education"} 
            content={Education} 
            modifierList={modifierEducation} 
            inputLabel={["Institution", "Major", "Researches"]} //keep label in this order
          />
        </div>
        <PreviewCV headerSection={{firstName, lastName, email, phone, address, description}} bodySection = {{workingExperience, Education}}/>
      </div>
    </>
    
  )

}

export default App
