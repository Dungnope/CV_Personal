import { Fragment, useEffect, useState } from 'react';
import '../styels/PreviewCV.css'
import { Mail, MapPinHouse, Phone, ZapIcon, ZoomIn, ZoomOut } from 'lucide-react';

const Info = (props) => {
    if(props.data !== ""){
        return (
            <>
                <li>{props.data}</li>
            </>
        )
    }
    return null;
}

const HeaderPersonalInfo = ({generalInfo}) => {
    return (
        <section className="preview__CV_header">
            <div className="preview__CV__header--name">{generalInfo.firstName.data + " " + generalInfo.lastName.data}</div>
            <ul className="preview__CV__header--info">
                {   generalInfo.email.data ?
                    <div className='preview_logo_data'>
                        <Mail size={20}/>
                        <Info data={generalInfo.email.data}/>
                    </div> : null
                }

                {
                    generalInfo.phone.data ?
                    <div className='preview_logo_data'>
                        <Phone size={20}/>
                        <Info data={generalInfo.phone.data}/>
                    </div> : null
                }

                {
                    generalInfo.address.data ?
                    <div className='preview_logo_data'>
                        <MapPinHouse />
                        <Info data={generalInfo.address.data}/>
                    </div> : null
                }
            </ul>
            <p className="preview__CV__header--desc">
                {generalInfo.description.data}
            </p>
        </section>
    )
}

const ZoomPreview = ({stateVar, setState}) =>{
    return (
        <div  className="preview__CV--zoom">
            <ZoomOut size={20} style={{cursor: 'pointer'}} onClick={() => stateVar > 0 ? setState(+((stateVar - 0.1).toFixed(1))) : null}/>
            <span style={{position: 'absolute', left: '50%', transform: 'translateX(-50%)'}}>{(stateVar*100).toFixed(0)}%</span>
            <ZoomIn style={{cursor: 'pointer'}} size={20} onClick={() => stateVar < 1.5 ? setState(+((stateVar + 0.1).toFixed(1))) : null}/>
        </div>
    )
}

const BodyPersonalInfo = ({datablock, previewTitle}) => {

    const checkDateValid = (dateDate) => {
        return dateDate.date.from === "" || dateDate.date.from === "undefined/" 
                                            ||
        dateDate.date.to === "" || dateDate.date.to === "undefined/" ? true : false
    }


    return (
        <section className="preview__CV_body">
            <p className="preview__CV_body--title">{previewTitle}</p>
            <div className="preview__CV_body--content">
                {
                    datablock.map(data => {
                        //change date format view
                        let [startYear, startMonth] = data.date.from.split("-"); 
                        let [endYear, endMonth] = data.date.to === "Present" ? data.date.to : data.date.to.split("-"); 
                        return (
                            <Fragment key={data.id}>
                                <a href={"#"+data.id}>
                                    <div>
                                        <p className="preview__CV_body--jobTitle">{data.title}</p>
                                        <div className="preview__CV_body--work_place_and_time">
                                            <p className="preview__CV_body--place">{data.institution}</p>
                                            {  checkDateValid(data) ? null : 
                                                <p className="preview__CV_body--time">
                                                    {`${startMonth}/${startYear}`}
                                                    {` - `}
                                                    {data.date.to === new Date().toISOString().slice(0,10) ? "Present" : `${endMonth}/${endYear}`}
                                                </p>
                                            }
                                        </div>
                                        <ul className="preview__CV_body--experience_list">
                                            {
                                                data.highlights.split("\n").map((highlight, idx) => {
                                                    return (
                                                        highlight !== "" ? <li key={highlight+idx}>{highlight}</li> : null
                                                    )
                                                })
                                            }
                                        </ul>
                                    </div>
                                </a>
                            </Fragment>
                        )
                    })
                }
            </div>
        </section> 
    )
}

const BodyPersonalInfoList = ({datablock, previewTitle}) => {
    return (
        <section className="preview__CV_body">
            <p className="preview__CV_body--title">{previewTitle}</p>
            <div className="preview__CV_body--content">
                {
                    datablock.map(data => {
                        return (
                            <Fragment key={data.id}>
                                <a className="delete__underline" href={"#"+data.id}>
                                    <div>
                                        <ul className="preview__CV_body--experience_list">
                                            {
                                                data.highlights.split("\n").map((highlight, idx) => {
                                                    return (
                                                        highlight !== "" ? <li key={highlight+idx}>{highlight}</li> : null
                                                    )
                                                })
                                            }
                                        </ul>
                                    </div>
                                </a>
                            </Fragment>
                        )
                    })
                }
            </div>
        </section> 
    )
}

const BodyPersonalInfoForPrint = ({datablock, previewTitle}) => {

    const checkDateValid = (dateDate) => {
        return dateDate.date.from === "" || dateDate.date.from === "undefined/" 
                                            ||
        dateDate.date.to === "" || dateDate.date.to === "undefined/" ? true : false
    }

    return (
        <section className="preview__CV_body">
            <p className="preview__CV_body--title">{previewTitle}</p>
            <div className="preview__CV_body--content">
                {
                    datablock.map(data => {
                        //change date format view
                        let [startYear, startMonth] = data.date.from.split("-"); 
                        let [endYear, endMonth] = data.date.to === "Present" ? data.date.to : data.date.to.split("-"); 
                        return (
                            <Fragment key={data.id}>
                                <div>
                                    <div>
                                        <p className="preview__CV_body--jobTitle">{data.title}</p>
                                        <div className="preview__CV_body--work_place_and_time">
                                            <p className="preview__CV_body--place">{data.institution}</p>
                                            {  checkDateValid(data) ? null : 
                                                <p className="preview__CV_body--time">
                                                    {`${startMonth}/${startYear}`}
                                                    {` - `}
                                                    {data.date.to === new Date().toISOString().slice(0,10) ? "Present" : `${endMonth}/${endYear}`}
                                                </p>
                                            }
                                        </div>
                                        <ul className="preview__CV_body--experience_list">
                                            {
                                                data.highlights.split("\n").map((highlight, idx) => {
                                                    return (
                                                        highlight !== "" ? <li key={highlight+idx}>{highlight}</li> : null
                                                    )
                                                })
                                            }
                                        </ul>
                                    </div>
                                </div>
                            </Fragment>
                        )
                    })
                }
            </div>
        </section> 
    )
}

const BodyPersonalInfoListForPrint = ({datablock, previewTitle}) => {
    return (
        <section className="preview__CV_body">
            <p className="preview__CV_body--title">{previewTitle}</p>
            <div className="preview__CV_body--content">
                {
                    datablock.map(data => {
                        return (
                            <Fragment key={data.id}>
                                <div className="delete__underline" href={"#"+data.id}>
                                    <div>
                                        <ul className="preview__CV_body--experience_list">
                                            {
                                                data.highlights.split("\n").map((highlight, idx) => {
                                                    return (
                                                        highlight !== "" ? <li key={highlight+idx}>{highlight}</li> : null
                                                    )
                                                })
                                            }
                                        </ul>
                                    </div>
                                </div>
                            </Fragment>
                        )
                    })
                }
            </div>
        </section> 
    )
}

const PreviewCV = (props) => {
    const generalInfo = props.headerSection;
    const {workingExperience, Education, Skills} = props.bodySection;
    const [zoomValue, setZoom] = useState(1.0);

    return (
        <div className='preview__CV__container'>
            <ZoomPreview stateVar={zoomValue} setState={setZoom}/>
            <div className="preview__CV" style={{zoom: `${zoomValue}`}}>
                <div className="preview__CV--content">
                    <HeaderPersonalInfo 
                        generalInfo={generalInfo}
                    />
                    <BodyPersonalInfo datablock={workingExperience} previewTitle={"Working experiences"} />
                    <BodyPersonalInfo datablock={Education} previewTitle={"Education"}/>
                    <BodyPersonalInfoList datablock={Skills} previewTitle={"Skills"}/>
                </div>
            </div>
        </div>
    )
}

export{PreviewCV, Info, HeaderPersonalInfo, BodyPersonalInfo, BodyPersonalInfoList, BodyPersonalInfoListForPrint, BodyPersonalInfoForPrint}