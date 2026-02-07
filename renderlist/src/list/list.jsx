import styles from "./list.module.css";

function List() {
  const fruits = [
    { id: 1, name: "Apple", calories: 95 },
    { id: 2, name: "pineapple", calories: 37 },
    { id: 3, name: "Banana", calories: 195 },
    { id: 4, name: "Orange", calories: 45 },
    { id: 5, name: "Coconut", calories: 159 },
  ];
  //fruits.sort((a, b) => a.name.localeCompare(b.name));//for sorting the items by name
  //fruits.sort((a, b) => a.calories - b.calories); //sorting using calories (numeric data uncoment to see)
  //filter the high and ow calorie fruits and assign to a constant
  const lowCalorieFruits = fruits.filter((fruits) => fruits.calories < 100);
  const highCalorieFruits = fruits.filter((fruits) => fruits.calories > 100);
  const highCloriesItems = highCalorieFruits.map(
    (
      highCalorieFruits, //assign the high calorie fruits to a constant used to display
    ) => (
      <li key={highCalorieFruits.id}>
        {highCalorieFruits.name}:&nbsp;
        <b>{highCalorieFruits.calories}</b>
      </li>
    ),
  );

  const listItems = lowCalorieFruits.map((lowCalorieFruits) => (
    <li key={lowCalorieFruits.id}>
      {lowCalorieFruits.name}:&nbsp;
      <b>{lowCalorieFruits.calories}</b>
    </li>
  ));
  return (
    <>
      <div className={styles.Content}>
        <h1>Fruits and Calorie Study</h1>
        <div div className={styles.high}>
          <h2>High calorie Fruits</h2>
          <ul>{highCloriesItems}</ul>
        </div>
        <div className={styles.low}>
          {" "}
          <h2>Low calorie Fruits</h2>
          <ul>{listItems}</ul>
        </div>
      </div>
    </>
  );
}
export default List;
