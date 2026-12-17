import { Download, DownloadCloud, Eraser, List, Moon, SaveCheckIcon, Sun, Upload } from "lucide-react";
import { Children, startTransition } from "react";
import { Bounce, toast } from "react-toastify";
import { CloseToastButton, ToastMsg, ToastMsgUpload, ToastMsgUploadComplete, ToastMsgUploadFailed } from "./ToastAnnounce";
import { Download_Data, Upload_Data, UploadSuccess } from "./Download_Upload";
import { ToastContainer } from "react-toastify/unstyled";
import '../styels/CV_ultilities.css'
const CvButtontest = ({isDarkMode, children}) => {
    return(
    <div className='ultilities__function'>
        {children}
        <ToastContainer
            position="top-left"
            autoClose={1500}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick={true}
            closeButton={CloseToastButton}
            rtl={false}
            pauseOnFocusLoss
            pauseOnHover
            theme={isDarkMode ? 'dark' : 'light'}
            transition={Bounce}
        />
    </div>
    )
}

const CvShowHideForm = ({setShowFormContainer, showFormContainer}) => {
    return (
        <span title='Show or hide form container' className='Form__showhide' onClick={() => {
            startTransition(() => setShowFormContainer(!showFormContainer));
          }}> <List />
        </span>
    )
}

const CvDarkLightMode = ({setViewMode, isDarkMode}) => {
    return(
        <span title='change dark and light mode' className='Form__darklight' onClick={() => {
          setViewMode(!isDarkMode);
        }}> {isDarkMode ? <Moon /> : <Sun />}
        </span>
    )
}

const CvDeleteAllDataButton = ({modifierWorking, modifierEducation, modifierSkill, changeGeneralInfor}) => {
    return(
        <span title='delete all data' className='Form__erase-all' 
        onClick={() => {
            modifierWorking([]); modifierEducation([]); modifierSkill([{id: "DONT_TOUCH_THIS_CONFIDENTIAL_DATA", highlights: ""}]); 
                changeGeneralInfor(
                    {
                      firstName: { data: "", id: "11" },
                      lastName: { data: "", id: "22" },
                      email: { data: "", id: "33" },
                      phone: { data: "", id: "44" },
                      address: { data: "", id: "55" },
                      description: { data: "", id: "66" }
                    }
                );
            }
        }> <Eraser />
        </span>
    )
}

const CvSaveDataButton = ({modifierData, mergeData, generalInfor, workingExperience, Education, Skills, children}) => {
    return(
        <span onClick={(e) => {
            modifierData({
              ...mergeData,
              header: generalInfor,
              body: {
                workingExperience: workingExperience, Education: Education, Skills: Skills
              }
            });
            toast.success(<ToastMsg />);
          }} title='Save current Data' className='Form__saveCurrent'>
            <SaveCheckIcon />
            {children}
        </span>
    )
}

const CvDownloadRawButton = ({modifierData, mergeData, generalInfor, workingExperience, Education, Skills}) => {
    return(
        <span onClick={(e) => {
          modifierData({
            ...mergeData,
            header: generalInfor,
            body: {
              workingExperience: workingExperience, Education: Education, Skills: Skills
            }
          });
          Download_Data(mergeData, "cvData"), e.stopPropagation();
          }} title='Download current data' className='Form__DownloadData'>
          <Download size={20}/>
          <div className='Form__DownloadData_beforeDownload'>
            <span>Remember save current data before download</span>
          </div>
        </span>
    )
}

const CvUploadButton = ({modifierData, changeGeneralInfor, modifierWorking, modifierEducation, modifierSkill}) => {
    return(
        <span onClick={(e) => {e.stopPropagation(); e.currentTarget.lastElementChild.click();
          }} title='Upload your cv data' className='Form__UploadData'>
          <Upload size={20}/>
          <input onChange={(e) => 
            {toast.info(<ToastMsgUpload />); Upload_Data(e.currentTarget.files[0])
              .then((data) => 
                {
                  if(UploadSuccess(data, modifierData)){
                    toast.success(<ToastMsgUploadComplete />, {
                    className: "successUpload",});
                    modifierData(data);
                    changeGeneralInfor(data.header);
                    modifierWorking(data.body.workingExperience);
                    modifierEducation(data.body.Education);
                    modifierSkill(data.body.Skills);
                  }  
                  else {
                    toast.error('CV format or structure not right', {
                      className: "failedUpload", style: {
                      color: "var(--white-color)"}
                      })
                  }
                })
              .catch((error) => {toast.error(<ToastMsgUploadFailed />, {
                className: "failedUpload"
                })
              })
            }
          } 
          type="file" id='Form_UploadFile' className='Form_UploadBtn'/>
        </span>
    )
}

const CvDownloadButton = ({props}) => {
    return(
        <span onClick={() => window.print()} title='Open and download PDF format' className='Form__downloadCV'>
          <DownloadCloud />
        </span>
    )
}

export {CvButtontest, CvShowHideForm, CvDarkLightMode, CvDeleteAllDataButton, CvSaveDataButton, CvDownloadRawButton, CvUploadButton, CvDownloadButton}