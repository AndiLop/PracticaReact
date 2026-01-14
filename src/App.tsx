import Card, { CardBody } from "./components/Card";
import List from "./components/List";
function App() {
  return (
    <Card>
      <CardBody title="Hola Mundo" text="El texto del componente" /> //children
      <List />
    </Card>
  );
}
export default App;
