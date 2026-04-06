import React, { useState } from 'react'
import Button from '../component/Button';
import axios from 'axios';

function SignupPage() {

    const [formData, setFormData]=useState({
        name: '',
        email : ''
    });

    const handleChange=(e)=>{
        setFormData({
            ...formData,
           [e.target.name]: e.target.value 
        })
    }

    const handleSubmit=async(e)=>{
      e.preventdefault();
     try{
            const response=await axios.post('http://localhost:4004/findproduct',{
              name: formData.name,
              email: formData.email

            });
            console.log("case", response)
            }
            catch(e){
              console.log("error ", e);
            }
    }
    
  return (
    <div className="border border-black p-6 bg-beige max-w-md mx-auto mt-10 rounded-lg">
      <h2 className="text-xl font-semibold mb-4 text-center">Sign In</h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div>
          <label className="block mb-1">Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your name"
            className="w-full border p-2 rounded"
            required
          />
        </div>

        <div>
          <label className="block mb-1">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
            className="w-full border p-2 rounded"
            required
          />
        </div>

        <Button name="sign-in"/>
      </form>
    </div>
  );
}

export default SignupPage;
