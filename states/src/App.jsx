import Product from "./Product";
import { clothes1, clothes2, class1, class2 } from "./data";

// Component hiển thị sản phẩm
function App() {
  return (
    <div>
      <h1>Clothes 1 va 2</h1>
      <Product title="Clothes 1" item={clothes1} />
      <Product title="Clothes 2" item={clothes2} />
    </div>
  );
}

// Component hiển thị lớp học
export function Class() {
  return (
    <div>
      <h1>Class 1 va 2</h1>
      <Product title="Class 1" item={class1} />
      <Product title="Class 2" item={class2} />
    </div>
  );
}

export default App;
