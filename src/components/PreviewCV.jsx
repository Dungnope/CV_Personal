import { Fragment, useEffect } from 'react';
import '../styels/PreviewCV.css'
import { Mail, MapPinHouse, Phone } from 'lucide-react';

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

const HeaderPersonalInfo = ({firstName, lastName, email, phone, address, description}) => {
    return (
        <section className="preview__CV_header">
            <div className="preview__CV__header--name">{firstName + " " + lastName}</div>
            <ul className="preview__CV__header--info">
                {   email ?
                    <div className='preview_logo_data'>
                        <Mail size={20}/>
                        <Info data={email}/>
                    </div> : null
                }

                {
                    phone ?
                    <div className='preview_logo_data'>
                        <Phone size={20}/>
                        <Info data={phone}/>
                    </div> : null
                }

                {
                    address ?
                    <div className='preview_logo_data'>
                        <MapPinHouse />
                        <Info data={address}/>
                    </div> : null
                }
            </ul>
            <p className="preview__CV__header--desc">
                {description}
            </p>
        </section>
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
                            <Fragment key={crypto.randomUUID()}>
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
                                        data.highlights.split("\n").map(highlight => {
                                            return (
                                                highlight !== "" ? <li key={crypto.randomUUID()}>{highlight}</li> : null
                                            )
                                        })
                                    }
                                </ul>
                            </Fragment>
                        )
                    })
                }
            </div>
        </section> 
    )
}

const PreviewCV = (props) => {
    const {firstName, lastName, email, address, phone, description} = props.headerSection;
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
                    description={description}
                />
                <BodyPersonalInfo datablock={workingExperience} previewTitle={"Working experiences"} />
                <BodyPersonalInfo datablock={Education} previewTitle={"Education"}/>
            </div>
        </div>
    )
}

export default PreviewCV