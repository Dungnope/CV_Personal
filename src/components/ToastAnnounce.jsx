import { toast } from "react-toastify"
import { SquareX } from "lucide-react";

  const CloseToastButton = ({ closeToast }) => (
    <div style={{position: 'absolute', top: "8px", right: "8px"}}>
        <SquareX color="var(--text-color)" size={18} onClick={closeToast}/>
    </div>
  );

const ToastMsg = ({closeToast, toastProps}) => {
  return(
    <div>
      <p style={{color: "var(--text-color)"}}>You've saved your current data</p>
    </div>
  )
}

const ToastMsgDownload = ({closeToast, toastProps}) => {
  return(
    <div>
      <p style={{color: "var(--text-color)"}}>You've downloaded your current data</p>
    </div>
  )
}

const ToastMsgUpload = ({closeToast, toastProps}) => {
  return(
    <div>
      <p style={{color: "var(--text-color)"}}>Uploading...</p>
    </div>
  )
}

const ToastMsgUploadComplete = ({closeToast, toastProps}) => {
  return(
    <div>
      <p style={{color: "var(--text-color)", fontWeight: "var(--weight-medium)"}}>Upload successed</p>
      <p>Your file will be showed on preview soon!</p>
    </div>
  )
}

const ToastMsgUploadFailed = ({closeToast, toastProps}) => {
  return(
    <div>
      <p style={{color: "var(--white-color)", fontWeight: "var(--weight-medium)"}}>Something went wrong.</p>
      <p style={{color: "var(--horizontal-line)"}}>Your file couldn't be uploaded. Please try again in a moment.</p>
    </div>
  )
}

export {CloseToastButton, ToastMsg, ToastMsgDownload, ToastMsgUpload, ToastMsgUploadComplete, ToastMsgUploadFailed}