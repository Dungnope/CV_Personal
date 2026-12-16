import { toast, ToastContainer, Bounce } from "react-toastify";
import { ToastMsgDownload } from "./ToastAnnounce";

const Download_Data = (data, fileName) => {

    let jsonData = JSON.stringify(data);

    // Create a new Blob object with the JSON data and set its type
    let blob = new Blob([jsonData], { type: 'application/json' });

    // Create a temporary URL for the file
    let url = URL.createObjectURL(blob);

    //add new link
    let link = document.createElement('a');
    link.setAttribute('download', fileName);

    link.href = url;

    document.body.appendChild(link);
    link.click();

    // Clean up the temporary URL and link element
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}

const Upload_Data = (data) => {
    //wait data upload
    return new Promise(async(resolve, reject) => {
        let response = await new Promise( (resolve) => {
            setTimeout(() =>  resolve(data.text()), 2000);
        });
        
        let dataBlock;

        //if dataBlock not JSON so reject an error message 
        try{
            dataBlock = JSON.parse(response);
        }
        catch(error){
            console.log(error)
            reject("error data");
        }

        resolve(dataBlock);
    })

}

const UploadSuccess = (data, stateUpdate) => {
    stateUpdate(data);
    if(data.dataType === "DungNope"){
        localStorage.setItem("CvData", JSON.stringify(data));
    } 
    return (data.dataType !== "DungNope" || data.dataType === undefined) ? false : true;
}



export {Download_Data, Upload_Data, UploadSuccess}