import "./styles.scss";
import ProductsList from "./components/ProductsList";
import SearchFilter from "./components/SearchFilter";
import ProgressBar from "./components/ProgressBar";
export default function App() {
  return (
    <div className="App">
      <ProgressBar />
      <SearchFilter />
      <ProductsList />
    </div>
  );
}
