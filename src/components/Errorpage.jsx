import React from 'react';
import { Link } from 'react-router-dom';
import '../Errorpage.css';
import error from "../assets/errorbg.jpg"

const Errorpage = () => {
  return (
    <div className="errorContainer">
        <div className="errorhead"><h1>Oops something went wrong..!</h1></div>
        <div className="errorbody">
            <div className="errorimg"><img src={error} alt="" /></div>
            <div className="golink"><Link to="/">Go Home</Link></div>
        </div>
    </div>
  );
};

export default Errorpage;
