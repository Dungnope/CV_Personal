import { toast } from "react-toastify"

const ToastMsg = ({closeToast, toastProps}) => {
  return(
    <div>
      <p style={{color: "var(--text-color)"}}>You've saved your current data</p>
    </div>
  )
}

export {ToastMsg}