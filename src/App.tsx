import SideBar from "./components/SideBar";
import Header from "./components/Header";

export default function App() {
  return (
    <div className="flex h-screen">
      <SideBar />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 p-4 bg-gray-50"></main>
      </div>
    </div>
  );
}
