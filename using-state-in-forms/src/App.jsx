/*import { useState } from "react";
import "./App.css";

function App() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    feedback: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const isSubmitDisabled =
    !formData.name || !formData.email || !formData.feedback;

  return (
    <div className="container">
      <h1>User Feedback Form</h1>

      <form className="form">
        <label>
          Name
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
          />
        </label>

        <label>
          Email
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
          />
        </label>

        <label>
          Feedback
          <textarea
            name="feedback"
            maxLength="200"
            value={formData.feedback}
            onChange={handleChange}
          />
        </label>

        <p className="counter">
          {formData.feedback.length} / 200 characters
        </p>

        <button disabled={isSubmitDisabled}>Submit</button>
      </form>

      <div className="preview">
        <h2>Live Preview</h2>
        <p>Name: {formData.name}</p>
        <p>Email: {formData.email}</p>
        <p>Feedback: {formData.feedback}</p>
      </div>
    </div>
  );
}

export default App;
*/
import { useState } from "react";

function UserForm() {
 const [formData, setFormData] = useState({
 name: "",
 email: "",
 feedback: "",
 });

 const handleChange = (e) => {
 const { name, value } = e.target;
 console.log(`Updating ${name}:`, value);
 setFormData((prevData) => ({
   ...prevData,
   [name]: value,
 }));
 };

 return (
 <div style={{ textAlign: "center", marginTop: "20px" }}>
   <h1>User Form</h1>
   <form>
     <label>
       Name:
       <input
         type="text"
         name="name"
         value={formData.name}
         onChange={handleChange}
       />
     </label>
     <br />
     <label>
       Email:
       <input
         type="email"
         name="email"
         value={formData.email}
         onChange={handleChange}
       />
     </label>
      <br />
       <label>
          Feedback:
          <textarea name="feedback" value={formData.feedback} onChange={handleChange} placeholder="Write your feedback..." maxLength={200} />
        </label>
        <p>{formData.feedback.length} / 200 characters</p>
   </form>
   <h2>Preview</h2>
   <p>Name: {formData.name}</p>
   <p>Email: {formData.email}</p>
    <p>Feedback: {formData.feedback}</p>
 </div>
 );
}

export default UserForm;

