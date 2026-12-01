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
        "title": "C++ Game Developer",
        "institution": "Indie Game Studio",
        "date": {
            "from": "01/2022",
            "to": "08/2023"
        },
        "highlights": [
            "Developed 2D games using C++ and SDL2",
            "Implemented game loops, collision detection, and input handling",
            "Optimized game performance and memory usage"
        ],
        "id": "251fbe1e05"
    },
    {
        "title": "SDL2 Framework Developer",
        "institution": "PixelForge Studio",
        "date": {
            "from": "09/2023",
            "to": "06/2024"
        },
        "highlights": [
            "Created a reusable SDL2 framework for 2D game development",
            "Designed systems for rendering, audio, and event handling",
            "Built reusable boilerplate code for beginner game developers"
        ],
        "id": "1a5a9536b6"
    },
    {
        "title": "Junior C++ Developer",
        "institution": "TechCore Solutions",
        "date": {
            "from": "07/2024",
            "to": "03/2025"
        },
        "highlights": [
            "Applied object-oriented programming principles in C++ projects",
            "Worked with data structures and algorithms",
            "Used Git for version control and collaborative development"
        ],
        "id": "3c8d7e9f12"
    },
    {
        "title": "Independent Game Developer",
        "institution": "Freelance",
        "date": {
            "from": "04/2025",
            "to": "Present"
        },
        "highlights": [
            "Designed and developed small-scale 2D games using SDL2",
            "Implemented gameplay mechanics and reusable game systems",
            "Managed development workflows from prototyping to release"
        ],
        "id": "5f6a2b8c91"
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
