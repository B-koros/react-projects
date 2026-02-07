import React from "react";
function List(props) {
  const category = props.category;
  const itemList = props.items;
  const listItems = itemList.map((items) => (
    <li key={items.id}>
      {" "}
      {items.name}:&nbsp;
      <b>{items.Calories}</b>
    </li>
  ));
  return (
    <>
      <h3> {category}</h3>
      <ul>{listItems}</ul>
    </>
  );
}
export default List;
