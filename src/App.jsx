import { startTransition, useEffect, useState, ViewTransition } from 'react'
import {FormHeader, FormBody, FormListData} from './components/Form.jsx'
import {BodyPersonalInfoList, PreviewCV} from './components/PreviewCV.jsx'
import './styels/App.css'
import { changeDataObj } from './utilities.jsx'
import { Download, DownloadCloud, Eraser, HardDriveDownload, List, Moon, SaveCheckIcon, Sun, Upload } from 'lucide-react'
import { HeaderPersonalInfo} from './components/PreviewCV.jsx'
import { BodyPersonalInfoForPrint, BodyPersonalInfoListForPrint } from './components/FormPrint.jsx'
import { ToastContainer, toast, Bounce } from 'react-toastify/unstyled'
import { CloseToastButton, ToastMsg, ToastMsgDownload, ToastMsgUpload, ToastMsgUploadComplete, ToastMsgUploadFailed } from './components/ToastAnnounce.jsx'
import 'react-toastify/dist/ReactToastify.css';
import {Download_Data, Upload_Data, UploadSuccess } from './components/Download_Upload.jsx'
import {SaveLocalStorage} from './components/SaveLocalStorage.jsx'
function App() {
  // heading form

const [generalInfor, changeGeneralInfor] = useState({
  firstName: { data: "Alexander", id: "11" },
  lastName: { data: "Morgan", id: "22" },
  email: { data: "alexander.morgan@gmail.com", id: "33" },
  phone: { data: "+1 202 555 0147", id: "44" },
  address: { data: "New York, United States", id: "55" },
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
        "title": "Advanced C++ Programming",
        "institution": "CodeAcademy Institute",
        "date": {
            "from": "2023-07-01",
            "to": "2023-12-15"
        },
        "highlights": "Learned modern C++ features and object-oriented programming\nPracticed memory management, templates, and standard library usage\nCompleted practical programming assignments and projects",
        "id": "edu3b92c"
    },
    {
        "title": "2D Game Development",
        "institution": "Digital Arts & Technology Center",
        "date": {
            "from": "2024-01-10",
            "to": "2024-06-20"
        },
        "highlights": "Explored game design principles and gameplay architecture\nLearned sprite animation, collision detection, and game physics\nDeveloped a small 2D game as a final course project",
        "id": "edu7d45e"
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
    highlights: "Proficient in C++ programming, including object-oriented design, modern language features, and efficient implementation of software components.\nStrong understanding of data structures, algorithms, memory management, and computational complexity for building optimized applications.\nExperienced in developing 2D games using SDL2, implementing game loops, rendering systems, collision detection, and real-time input handling.\nFamiliar with software architecture, modular programming, design patterns, and writing maintainable and reusable code.\nSkilled in debugging, profiling, identifying performance bottlenecks, and optimizing applications for memory efficiency and runtime performance.\nComfortable using Git and GitHub for version control, source code management, collaborative development, and project maintenance."
  }
])

const [darkMode, setViewMode] = useState(false);

const [allData, modifierData] = useState({
  dataType: "DungNope",
  header: generalInfor,
  body: {
    workingExperience: workingExperience, Education: Education, Skills: Skills
  }
})

//update data when upload file or local storage contain them
console.log(allData);

const [showFormContainer, setShowFormContainer] = useState(true);

  return (
    <>
      <div className={darkMode ? "main__container dark-theme" : "main__container"}>
        <span title='Show or hide form container' className='Form__showhide' onClick={() => {
          startTransition(() => setShowFormContainer(!showFormContainer));
        }}> <List size={26}/>
        </span>

        <span title='change dark and light mode' className='Form__darklight' onClick={() => {
          setViewMode(!darkMode);
        }}> {darkMode ? <Moon /> : <Sun />}
        </span>

        <span title='delete all data' className='Form__erase-all' onClick={() => {
          modifierWorking([]); modifierEducation([]); modifierSkill([{id: "DONT_TOUCH_THIS_CONFIDENTIAL_DATA", highlights: ""}]); changeGeneralInfor(
              {
                firstName: { data: "", id: "11" },
                lastName: { data: "", id: "22" },
                email: { data: "", id: "33" },
                phone: { data: "", id: "44" },
                address: { data: "", id: "55" },
                description: { data: "", id: "66" }
              }
            );
          }}> <Eraser />
        </span>

        <span onClick={(e) => {toast.success(<ToastMsg />);
          modifierData({
            ...allData,
            header: generalInfor,
            body: {
              workingExperience: workingExperience, Education: Education, Skills: Skills
            }
          }); SaveLocalStorage(allData);
        }} title='Save current Data' className='Form__saveCurrent'>
          <SaveCheckIcon />
          
          {/* for download current JSON saved data */}
          <span onClick={(e) => {Download_Data(allData, "cvData"), e.stopPropagation();
            }} title='Download current data' className='Form__DownloadData'>
            <Download size={20}/>
          </span>

          {/* upload data button */}
          <span onClick={(e) => {e.stopPropagation(); e.currentTarget.lastElementChild.click();
            }} title='Upload your cv data' className='Form__UploadData'>
            <Upload size={20}/>
            <input onChange={(e) => 
              {toast.info(<ToastMsgUpload />); Upload_Data(e.currentTarget.files[0])
                .then((data) => 
                  {UploadSuccess(data, modifierData) ? toast.success(<ToastMsgUploadComplete />, {
                    className: "successUpload",}) && modifierData(data) : toast.error('CV format or structure not right', {
                    className: "failedUpload", style: {
                      color: "var(--white-color)"}
                    })
                  })
                .catch((error) => {toast.error(<ToastMsgUploadFailed />, {
                  className: "failedUpload"
                })})}
            } 
            type="file" id='Form_UploadFile' className='Form_UploadBtn'/>
            
          </span>

        </span>
        <ToastContainer
            position="top-left"
            autoClose={1000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick={true}
            closeButton={CloseToastButton}
            rtl={false}
            pauseOnFocusLoss
            pauseOnHover
            theme={darkMode ? 'dark' : 'light'}
            transition={Bounce}
        />

        <span onClick={() => window.print()} title='Open and download PDF format' className='Form__downloadCV'>
          <DownloadCloud />
        </span>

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
