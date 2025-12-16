import { Link } from "react-router-dom";

export default function DisplayData({ books }) {
  return (
    <table border="1">
      <thead>
        <tr>
          <th>Title</th>
          <th>Author</th>
          <th>Edit</th>
          <th>Delete</th>
        </tr>
      </thead>
      <tbody>
        {books.map(b => (
          <tr key={b._id}>
            <td>{b.booktitle}</td>
            <td>{b.author}</td>
            <td><Link to={`/edit/${b._id}`}>Edit</Link></td>
            <td><Link to={`/Delete/${b._id}`}>Delete</Link></td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

