export default function Home() {
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1 style={{ fontSize: "2.5rem", fontWeight: "bold" }}>Todo List App</h1>

      <div style={{ marginTop: "20px" }}>
        <input
          type="text"
          placeholder="Enter a new task.."
          style={{
            padding: "6px",
            fontSize: "14px",
            width: "200px",
            marginRight: "6px",
          }}
        />
        <button style={{ padding: "6px 10px", fontSize: "14px" }}>Add</button>
      </div>

      <ul
        style={{
          listStyleType: "disc",
          textAlign: "left",
          display: "inline-block",
          marginTop: "20px",
        }}
      >
        <li>
          <input type="checkbox" /> Sleep
        </li>
        <li>
          <input type="checkbox" defaultChecked />{" "}
          <span style={{ textDecoration: "line-through" }}>
            Join React class
          </span>
        </li>
        <li>
          <input type="checkbox" /> Do react homework
        </li>
      </ul>
    </div>
  );
}
