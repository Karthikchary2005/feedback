import React, { useState } from "react";

function FeedbackForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Feedback submitted successfully!");
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <>
      <style>{`
        body{
          margin:0;
          font-family: Arial, Helvetica, sans-serif;
          background: linear-gradient(135deg,#4facfe,#00f2fe);
        }

        .container{
          display:flex;
          justify-content:center;
          align-items:center;
          height:100vh;
        }

        .card{
          background:white;
          padding:30px;
          width:350px;
          border-radius:12px;
          box-shadow:0 10px 25px rgba(0,0,0,0.2);
          transition:transform 0.3s;
        }

        .card:hover{
          transform:scale(1.03);
        }

        .title{
          text-align:center;
          margin-bottom:20px;
          font-size:24px;
          font-weight:bold;
          color:#333;
        }

        .input-field{
          width:100%;
          padding:10px;
          margin-bottom:15px;
          border:1px solid #ccc;
          border-radius:6px;
          font-size:14px;
          transition:all 0.3s;
        }

        .input-field:focus{
          outline:none;
          border-color:#4facfe;
          box-shadow:0 0 5px rgba(79,172,254,0.6);
        }

        textarea{
          resize:none;
          height:80px;
        }

        .btn{
          width:100%;
          padding:10px;
          background:#4facfe;
          color:white;
          border:none;
          border-radius:6px;
          font-size:16px;
          cursor:pointer;
          transition:background 0.3s,transform 0.2s;
        }

        .btn:hover{
          background:#1f7ae0;
          transform:translateY(-2px);
        }
      `}</style>

      <div className="container">
        <div className="card">

          <div className="title">Feedback Form</div>

          <form onSubmit={handleSubmit}>

            <input
              type="text"
              placeholder="Enter your name"
              className="input-field"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <input
              type="email"
              placeholder="Enter your email"
              className="input-field"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <textarea
              placeholder="Write your feedback..."
              className="input-field"
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            ></textarea>

            <button type="submit" className="btn">
              Submit Feedback
            </button>

          </form>

        </div>
      </div>
    </>
  );
}

export default FeedbackForm;