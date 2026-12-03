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
  const [workingExperience, modifierWorking] = useState(
  [
    {
        "title": "Junior C++ Programmer",
        "institution": "CodeCraft Software",
        "date": {
            "from": "2022-12-12",
            "to": "2023-06-30"
        },
        "highlights": "Wrote C++ utility programs to automate repetitive development tasks\nPracticed pointers, references, memory allocation, and file operations\nDebugged application errors and improved code readability",
        "id": "251fbe1e05"
    },
    {
        "title": "2D Game Developer",
        "institution": "Indie Game Studio",
        "date": {
            "from": "2023-07-01",
            "to": "2024-02-28"
        },
        "highlights": "Programmed player movement and enemy behavior for a platform game\nCreated level progression, scoring, and health management systems\nIntegrated sprite animations and keyboard-based controls",
        "id": "1a5a9536b6"
    },
    {
        "title": "Game Engine Programmer",
        "institution": "PixelForge Studio",
        "date": {
            "from": "2024-03-01",
            "to": "2024-10-31"
        },
        "highlights": "Built a tile map system for loading and rendering game levels\nImplemented entity management using linked lists and dynamic memory\nDeveloped resource loading tools for textures, fonts, and sound effects",
        "id": "2034lk23"
    },
    {
        "title": "Independent Game Developer",
        "institution": "Freelance",
        "date": {
            "from": "2024-11-01",
            "to": "2025-04-22"
        },
        "highlights": "Created a complete arcade-style game from concept to release\nDesigned enemy patterns, difficulty progression, and reward mechanics\nHandled playtesting, bug fixing, and final game builds",
        "id": "324sfd"
    }
  ]

  );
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
