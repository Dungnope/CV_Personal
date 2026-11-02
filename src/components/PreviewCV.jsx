import { useEffect } from 'react';
import '../styels/PreviewCV.css'

const PreviewCV = (props) => {
    const fullName = props.headerSection[0] + ' ' + props.headerSection[1];
    return (
        <div className="preview__CV">
            <div className="preview__CV--content">
                {fullName}
            </div>
        </div>
    )
}

export default PreviewCV