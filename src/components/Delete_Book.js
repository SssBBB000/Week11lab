import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

export default function DeleteBook() {
  const { id } = useParams();
  const navigate = useNavigate();

  axios.post("http://localhost:5000/deleteBook/" + id)
    .then(() => navigate("/DisplayBooksF1"));

  return null;
}
