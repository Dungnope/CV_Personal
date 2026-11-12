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
        <section className="preview__CV__header">
            <div className="preview__CV__header--name">{firstName + " " + lastName}</div>
            <ul className="preview__CV__header--info">
                <Info data={email}/>
                <Info data={phone}/>
                <Info data={address}/>
            </ul>
        </section>
    )
}

const PreviewCV = (props) => {
    const {firstName, lastName, email, address, phone} = props.headerSection;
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
            </div>
        </div>
    )
}

export default PreviewCV