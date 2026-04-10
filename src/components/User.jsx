import boy from "../assets/boy.svg";
import girl from "../assets/girl.svg";
export default function User({ item, deleteUser }) {
  return (
    <>
      <li
        style={{
          borderStyle: "solid",
          borderColor: item.gender == "Male" ? "green" : "pink",
        }}
      >
        <img src={item.gender == "Male" ? boy : girl} width={50} height={50} />
        <p style={{ color: "blue", fontSize: "30px" }}>{item.name}</p>
        <div className="control">
          <button onClick={() => deleteUser(item.id)}>ลบ</button>
        </div>
      </li>
    </>
  );
}
