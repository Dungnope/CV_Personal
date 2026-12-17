import { startTransition, useEffect, useState, ViewTransition } from 'react'
import {FormHeader, FormBody, FormListData} from './components/Form.jsx'
import {BodyPersonalInfoList, PreviewCV} from './components/PreviewCV.jsx'
import './styels/App.css'
import { HeaderPersonalInfo} from './components/PreviewCV.jsx'
import { BodyPersonalInfoForPrint, BodyPersonalInfoListForPrint } from './components/FormPrint.jsx'
import 'react-toastify/dist/ReactToastify.css';
import { CvButtonBox, CvDarkLightMode, CvDeleteAllDataButton, CvDownloadButton, CvDownloadRawButton, CvSaveDataButton, CvShowHideForm, CvUploadButton } from './components/CV_ulilities.jsx'
import { Bounce, toast, ToastContainer } from 'react-toastify'
import { CloseToastButton } from './components/ToastAnnounce.jsx'
function App() {
  // heading form

const [generalInfor, changeGeneralInfor] = useState({
  firstName: { data: "Firstname", id: "11" },
  lastName: { data: "Lastname", id: "22" },
  email: { data: "someone.doe@gmail.com", id: "33" },
  phone: { data: "+1 202 555 0147", id: "44" },
  address: { data: "Your address", id: "55" },
  description: { data: "Passionate software developer with experience in building interactive applications and user-friendly interfaces. Interested in game development, software engineering, and creating efficient solutions.", id: "66" }
});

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

  ]

);
const [Education, modifierEducation] = useState([
    {
        "title": "Bachelor of Computer Science",
        "institution": "University of Technology",
        "date": {
            "from": "2019-09-01",
            "to": "2023-06-30"
        },
        "highlights": "Studied programming fundamentals, computer architecture, and operating systems\nCompleted coursework in data structures and algorithms\nGraduated with a focus on software engineering",
        "id": "edu8f21a"
    },

    {
        "title": "Computer Systems and Architecture",
        "institution": "Open Learning Academy",
        "date": {
            "from": "2024-08-01",
            "to": "2024-12-20"
        },
        "highlights": "Studied CPU architecture, memory hierarchy, and machine-level representations\nLearned how compilers translate source code into executable programs\nPracticed low-level programming and performance analysis",
        "id": "edu5a61f"
    }
]);

const [Skills, modifierSkill] = useState([
  {
    id: "DONT_TOUCH_THIS_CONFIDENTIAL_DATA",
    highlights: "Proficient in C++ programming, including object-oriented design, modern language features, and efficient implementation of software components.\nExperienced in developing 2D games using SDL2, implementing game loops, rendering systems, collision detection, and real-time input handling.\nFamiliar with software architecture, modular programming, design patterns, and writing maintainable and reusable code.\nSkilled in debugging, profiling, identifying performance bottlenecks, and optimizing applications for memory efficiency and runtime performance.\nComfortable using Git and GitHub for version control, source code management, collaborative development, and project maintenance."
  }
])

const [darkMode, setViewMode] = useState(false);

const [mergeData, modifierData] = useState({
  dataType: "DungNope",
  header: generalInfor,
  body: {
    workingExperience: workingExperience, Education: Education, Skills: Skills
  }
})

const [showFormContainer, setShowFormContainer] = useState(true);

  return (
    <>
      <div className={darkMode ? "main__container dark-theme" : "main__container"}>
        {/* ultilities buttons */}
        <CvButtonBox isDarkMode={darkMode}>
          <CvShowHideForm setShowFormContainer={setShowFormContainer} showFormContainer={showFormContainer} />
          <CvDarkLightMode setViewMode={setViewMode} isDarkMode={darkMode} />
          <CvDeleteAllDataButton
            modifierWorking={modifierWorking} 
            modifierEducation={modifierEducation}
            modifierSkill={modifierSkill}
            changeGeneralInfor={changeGeneralInfor}
          />

          <CvDownloadButton />

          <CvSaveDataButton 
            workingExperience={workingExperience}
            modifierData={modifierData}
            generalInfor={generalInfor}
            Education={Education}
            Skills={Skills}
            mergeData={mergeData}
            isDarkMode={darkMode}
          >
            <CvDownloadRawButton 
               workingExperience={workingExperience}
              modifierData={modifierData}
              generalInfor={generalInfor}
              Education={Education}
              Skills={Skills}
              mergeData={mergeData}
            />

            <CvUploadButton 
              modifierData={modifierData}
              modifierEducation={modifierEducation}
              modifierSkill={modifierSkill}
              modifierWorking={modifierWorking}
              changeGeneralInfor={changeGeneralInfor}
            />
          </CvSaveDataButton>

        </CvButtonBox>

          <ToastContainer
          position="top-left"
          autoClose={1000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick={false}
          closeButton={CloseToastButton}
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme={darkMode ? 'dark' : 'light'}
          transition={Bounce}
          />
        <ViewTransition>
          <PreviewCV headerSection={generalInfor} bodySection = {{workingExperience, Education, Skills}}/>
        </ViewTransition>
        { showFormContainer &&
          <ViewTransition enter="slide-in" exit="slide-out">
            <div className='form__container'>
              <FormHeader
                changeGeneralInfor={changeGeneralInfor}
                content={generalInfor}
              />

              <FormBody key={"working"}
                titleSection={"Experience"} 
                content={workingExperience} modifierList={modifierWorking} 
                inputLabel={["Job title", "Company", "Responsibilities"]} //keep label in this order
              />

              <FormBody key={"education"}
                titleSection={"Education"} 
                content={Education} 
                modifierList={modifierEducation} 
                inputLabel={["Institution", "Major", "Researches"]} //keep label in this order
              />

              <FormListData
                titleSection={"Skills"} 
                content={Skills} 
                modifierList={modifierSkill} 
                inputLabel={"Skills list"} //keep label in this order
              />
            </div>
          </ViewTransition>
        }
      </div>

      {/* For print section only, don't touch if you don't know */}
      <div className="preview__CV--content--print">
        <HeaderPersonalInfo 
            generalInfo={generalInfor}
        />
        <BodyPersonalInfoForPrint datablock={workingExperience} previewTitle={"Working experiences"} />
        <BodyPersonalInfoForPrint datablock={Education} previewTitle={"Education"}/>
        <BodyPersonalInfoListForPrint datablock={Skills} previewTitle={"Skills"}/>
      </div>
    </>
  )

}

export default App
