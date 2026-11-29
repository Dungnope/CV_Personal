import { useEffect } from 'react';
import '../styels/PreviewCV.css'

const Info = (props) => {
    if(props.data !== ""){
        return (
            <li>{props.data}</li>
        )
    }
    return null;
}

const HeaderPersonalInfo = ({firstName, lastName, address, email, phone}) => {
    return (
        <section className="preview__CV_header">
            <div className="preview__CV__header--name">{firstName + " " + lastName}</div>
            <ul className="preview__CV__header--info">
                <Info data={email}/>
                <Info data={phone}/>
                <Info data={address}/>
            </ul>
        </section>
    )
}

const BodyPersonalInfo = ({datablock, previewTitle}) => {
    return (
        <section className="preview__CV_body">
            <p className="preview__CV_body--title">{previewTitle}</p>
            <div className="preview__CV_body--content">
                {
                    datablock.map(data => {
                        return (
                            <>
                                <p className="preview__CV_body--jobTitle">{data.title}</p>
                                <div className="preview__CV_body--work_place_and_time">
                                    <p className="preview__CV_body--place">{data.institution}</p>
                                    {data.date.from === "" 
                                        ||
                                    data.date.to === "" ? null : 
                                        <p className="preview__CV_body--time">{data.date.from} - {data.date.to}</p>
                                    }
                                </div>
                                <ul className="preview__CV_body--experience_list">
                                    {
                                        data.highlights.map(highlight => {
                                            return (
                                                highlight !== "" ? <li>{highlight}</li> : null
                                            )
                                        })
                                    }
                                </ul>
                            </>
                        )
                    })
                }
            </div>
        </section>
    )
}

const PreviewCV = (props) => {
    const {firstName, lastName, email, address, phone} = props.headerSection;
    const {workingExperience, Education} = props.bodySection;
    return (
        <div className="preview__CV">
            <div className="preview__CV--content">
                <HeaderPersonalInfo 
                    firstName={firstName}
                    lastName={lastName}
                    email={email}
                    address={address}
                    phone={phone}
                />
                <BodyPersonalInfo datablock={workingExperience} previewTitle={"Working experiences"} />
                <BodyPersonalInfo datablock={Education} previewTitle={"Education"}/>
            </div>
        </div>
    )
}

export default PreviewCV