import { useState } from "react";
import boy from "../assets/boy.svg";
import girl from "../assets/girl.svg";
import "./personList.css";
import User from "./User";
import { FaRegEye } from "react-icons/fa"; //ตาเปิด
import { FaRegEyeSlash } from "react-icons/fa"; //ตา ปิด
function PersonList({ data, deleteUser }) {
  const [show, setShow] = useState(true);
  const myStyle = {
    color: "red",
    fontSize: "30px",
  };
  return (
    <div className="container">
      <div className="header">
        <h1 style={myStyle}>จำนนวนประชาการ {data.length} คน</h1>
        <span onClick={() => setShow(!show)}>
          {show ? <FaRegEye fontSize={25} /> : <FaRegEyeSlash fontSize={25} />}
        </span>
      </div>
      <ul>
        {show &&
          data.map((item) => (
            <User key={item.id} item={item} deleteUser={deleteUser} />
          ))}
      </ul>
    </div>
  );
}

export default PersonList;
