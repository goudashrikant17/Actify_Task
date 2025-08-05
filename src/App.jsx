import { Button } from "@/components/ui/button";
import RightSight from "./pages/RightSight";
import LeftSide from "./pages/LeftSide";
import DetailsList from "./OwnComponents/DetailsList";
import CreateDetails from "./OwnComponents/CreateDetails";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import { store } from "./app/store";
import { Provider } from "react-redux";
import NotFound from "./OwnComponents/NotFound";
function App() {
  return (
    <Provider store={store}>
      <div className="">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/create" element={<CreateDetails />} />
          <Route path="/notFound" element={<NotFound />} />
        </Routes>
      </div>
    </Provider>
  );
}

export default App;

// waitttt
