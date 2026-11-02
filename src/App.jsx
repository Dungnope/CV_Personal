import { useEffect, useState } from 'react'
import Form from './components/Form.jsx'
import PreviewCV from './components/PreviewCV.jsx'
import './styels/App.css'

function App() {
  const [firstname, changeFirstName] = useState("");
  const [lastName, changeLastName] = useState("");
  const [email, changeEmail] = useState("");
  const [phone, changePhoneNumber] = useState("");

  return (
    <div className='main__container'>
      <Form 
        changeFirstName={changeFirstName} 
        changeLastName={changeLastName}
        changeEmail={changeEmail}
        changePhoneNumber={changePhoneNumber}
        />
      <PreviewCV headerSection={[firstname, lastName, email, phone]}/>
    </div>
  )

}

export default App
