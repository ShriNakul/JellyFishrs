function ListElement(props) {
  return (
    <li className={props.class}>
      <h6
        onClick={() => props.setPage?.(props.name)}
        className="nav-link White mb-0"
        style={{ cursor: "pointer" }}
      >
        {props.name}
      </h6>
    </li>
  );
}

export default ListElement;
