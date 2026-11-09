import { useEffect, useState } from 'react'
import FormHeader from './components/Form.jsx'
import PreviewCV from './components/PreviewCV.jsx'
import './styels/App.css'

function App() {
  const [firstName, changeFirstName] = useState("");
  const [lastName, changeLastName] = useState("");
  const [email, changeEmail] = useState("");
  const [phone, changePhoneNumber] = useState("");
  const [address, changeAddress] = useState("");

  return (
    <div className='main__container'>
      <FormHeader 
        changeFirstName={changeFirstName} 
        changeLastName={changeLastName}
        changeEmail={changeEmail}
        changePhoneNumber={changePhoneNumber}
        changeAddress={changeAddress}
      />
      <PreviewCV headerSection={{firstName, lastName, email, phone, address}}/>
    </div>
  )

}

export default App
