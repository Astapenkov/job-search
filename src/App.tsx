import { useState } from "react";
import "./App.css";
import { Header } from "./app/layout/Header/Header";
import { DotIcon } from "./shared/icon/DotIcon";
import image from "./shared/icon/image.png";
import { UserIcon } from "./shared/icon/UserIcon";
import { HomePages } from "./home/ui/HomePages";

function App() {
  const [activeNavId, setActiveNavId] = useState<string>("1");
  return (
    <>
      <Header
        logo={image}
        company=".FrontEnd"
        navItems={[
          { id: "1", label: "Вакансии FE" },
          { id: "2", label: "Обо мне", icon: <UserIcon /> },
        ]}
        dot={<DotIcon />}
        activeNavId={activeNavId}
        onNavChange={setActiveNavId}
      />
      <HomePages />
    </>
  );
}

export default App;
