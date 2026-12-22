import { useState } from "react";
import { Header } from "././layout/Header/Header";
import { DotIcon } from "../shared/icon/DotIcon";
import image from "../shared/icon/image.png";
import { HomePage } from "../pages/home/HomePage";
import { navItems } from "../shared/constants/constants";

function App() {
  const [activeNavId, setActiveNavId] = useState<string>("1");
  return (
    <>
      <Header
        logo={image}
        company=".FrontEnd"
        navItems={navItems}
        dot={<DotIcon color="#4263EB" />}
        activeNavId={activeNavId}
        onNavChange={setActiveNavId}
      />
      <HomePage />
    </>
  );
}

export default App;
