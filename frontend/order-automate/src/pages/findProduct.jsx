import React, { useState } from 'react';
import axios from 'axios';

function SearchPage() {
  const [formData, setFormData] = useState({
    searchTerm: '',
    flipkartUrl: '',
    amazonUrl: '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };


    const handleSubmit=async(e)=>{
     e.preventDefault();
     try{
            const response=await axios.post('http://localhost:4004/findproduct/find',{
              searchTerm : formData.searchTerm,
              firstUrl : formData.flipkartUrl,
              secondUrl : formData.amazonUrl

            });
            console.log("case", response.data)
            }
            catch(e){
              console.log("error ", e);
            }
    }

  return (
    <div className="border border-black p-6 max-w-md mx-auto mt-10 rounded">
      <h2 className="text-xl font-semibold mb-4 text-center">
        Product Search
      </h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div>
          <label>Search Term</label>
          <input
            type="text"
            name="searchTerm"
            value={formData.searchTerm}
            onChange={handleChange}
            placeholder="Enter search term"
            className="w-full border p-2 rounded"
            required
          />
        </div>

        <div>
          <label>Flipkart URL</label>
          <input
            type="url"
            name="flipkartUrl"
            value={formData.flipkartUrl}
            onChange={handleChange}
            placeholder="Enter Flipkart URL"
            className="w-full border p-2 rounded"
          />
        </div>

        <div>
          <label>Amazon URL</label>
          <input
            type="url"
            name="amazonUrl"
            value={formData.amazonUrl}
            onChange={handleChange}
            placeholder="Enter Amazon URL"
            className="w-full border p-2 rounded"
          />
        </div>

        <button
          type="submit"
          className="bg-black text-white p-2 rounded"
        >
          Submit
        </button>
      </form>
    </div>
  );
}

export default SearchPage;
