import List from "./list/list";

function App() {
  const fruits = [
    { id: 1, name: "Apple", Calories: 47 },
    { id: 2, name: "Banana", Clories: 197 },
    { id: 3, name: "Orange", Calories: 40 },
    { id: 4, name: "coconut", Calories: 104 },
    { id: 5, name: "Pineapple", Calories: 34 },
  ];
  const vegetables = [
    { id: 6, name: "Spinach", Calories: 129 },
    { id: 7, name: "Kales", Clories: 120 },
    { id: 8, name: "Carrots", Calories: 70 },
    { id: 9, name: "Potatoes", Calories: 110 },
    { id: 10, name: "Cerlery", Calories: 15 },
  ];

  return (
    <>
      <List items={fruits} category="Fruits" />
      <List items={vegetables} category="Vegetables" />
    </>
  );
}
export default App;
