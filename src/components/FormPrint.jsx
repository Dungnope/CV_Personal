import {Fragment } from "react"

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
                            <div>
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
                            </div>
                            </Fragment>
                        )
                    })
                }
            </div>
        </section> 
    )
}


export {BodyPersonalInfoForPrint, BodyPersonalInfoListForPrint}