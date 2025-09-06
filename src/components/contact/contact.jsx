import React from 'react'
import './contact.css'
import msgicon from '../../assets/msg-icon.png'
import mailicon from '../../assets/mail-icon.png'
import phoneicon from '../../assets/phone-icon.png'
import locationicon from '../../assets/location-icon.png'
import whitearrow from '../../assets/white-arrow.png'
const contact = () => {
  const [result, setResult] = React.useState("");
  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key","0edef53c-2f0c-464d-9a01-96e17dece689");
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("Form Submitted Successfully");
      event.target.reset();
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
  };

  return (
    <div className='contact'>
        <div className='contact-col'>
            <h3>Send us a message<img src={msgicon} alt=""></img></h3>
            <p>Feel free to reach out through the contact form or our contact
                information below .tour feedback ,questions,and suggestions 
                are important to us as to we strive provide exceptionalservice to 
                our university community.
            </p>
            <ul>
                <li>
                   <img src={mailicon} alt=""/>kavya@cheemala.gmail.com
                </li>
                <li><img src={phoneicon} alt=""/>+1-000-1234-567</li>
                <li><img src={locationicon} alt =""/>nehrunagar ,gakuwaka<br/>visakapatnam</li>
            </ul>
        </div>
                <div className='contact-col'>
                    <form onSubmit={onSubmit}>
                        <label>Your Name</label>
                        <input type="text" name='name' placeholder="Enter your name" required/>
                        <label>Phone Number</label>
                        <input type='tel' name='phone' placeholder='Enter your mobile number' required/>
                        <label>Write Your Messages here</label>
                        <textarea name="messages" rows='6' placeholder="enter your message" required></textarea>
                        <button type='submit' className='btn darkbtn'>Submit now<img src={whitearrow} alt=''></img></button>
                    </form> 
                    <span>{result}</span>
                </div>

    </div>
  )
}

export default contact