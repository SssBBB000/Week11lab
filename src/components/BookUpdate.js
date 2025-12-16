import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

export default function BookUpdate() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [state, setState] = useState({});

  useEffect(() => {
    axios.get("http://localhost:5000/getbook/" + id)
      .then(res => setState(res.data));
  }, [id]);

  const handleChange = e => {
    setState({ ...state, [e.target.name]: e.target.value });
  };

  const updateBook = e => {
    e.preventDefault();
    axios.post("http://localhost:5000/updatebook/" + id, state);
    navigate("/DisplayBooksF1");
  };

  return (
    <form onSubmit={updateBook}>
      <input name="booktitle" value={state.booktitle || ""} onChange={handleChange} />
      <button type="submit">Update</button>
    </form>
  );
}
