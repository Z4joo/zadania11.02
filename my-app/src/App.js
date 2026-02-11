import ProductPrice from "./components/ProductPrice";
import PhotoGallery from "./components/PhotoGallery";
import TaskManager from "./components/TaskManager";

import { BrowserRouter } from "react-router-dom";
import PostSearch from "./components/PostSearch";


function App() {
  return (
    <div>
      <ProductPrice />

      <PhotoGallery />

      <TaskManager />

      <BrowserRouter>
      <PostSearch />
    </BrowserRouter>
    </div>
  );
}

export default App;
