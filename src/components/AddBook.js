import React, { useState } from "react";
import axios from "axios";

export default function Book_Form() {
  const url = "http://localhost:5000/";

  const [state, setState] = useState({
    booktitle: "",
    author: "",
    formate: "",
    Topic: "",
    PubYear: 1990,
  });

  const handleChange = (e) => {
    setState({ ...state, [e.target.name]: e.target.value });
  };

  const OnSubmit = (e) => {
    e.preventDefault();
    axios.post(url + "addbooks", state);
  };

  return (
    <form onSubmit={OnSubmit}>
      <input name="booktitle" placeholder="Title" onChange={handleChange} />
      <input name="author" placeholder="Author" onChange={handleChange} />
      <select name="Topic" onChange={handleChange}>
        <option value="">Select Topic</option>
        <option value="CS">CS</option>
        <option value="AI">AI</option>
      </select>
      <input name="formate" placeholder="Format" onChange={handleChange} />
      <input type="number" name="PubYear" onChange={handleChange} />
      <button type="submit">Add Book</button>
    </form>
  );
}
