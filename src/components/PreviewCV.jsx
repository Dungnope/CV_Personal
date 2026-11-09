import { useEffect } from 'react';
import '../styels/PreviewCV.css'

const HeaderPersonalInfo = ({firstName, lastName, address, email, phone}) => {
    return (
        <section className="preview__CV__header">
            <div className="preview__CV__header--name">{firstName + " " + lastName}</div>
            <ul className="preview__CV__header--info">
                <li>{address}</li>
                <li>{email}</li>
                <li>{phone}</li>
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