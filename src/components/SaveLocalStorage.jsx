import { toast, ToastContainer } from "react-toastify";
import { ToastMsgUploadComplete } from "./ToastAnnounce";

const SaveLocalStorage = (data) => {
    localStorage.setItem("CvData", JSON.stringify(data));
}
export {SaveLocalStorage}