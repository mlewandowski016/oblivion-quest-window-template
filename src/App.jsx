import { useState, useRef } from "react";
import "./App.css";
import QuestCard from "./components/QuestCard";
import QuestEditSection from "./components/QuestEditSection";
import html2canvas from "html2canvas";

function App() {
  let [text, setText] = useState("");
  let [title, setTitle] = useState("");
  let [selectedIcon, setSelectedIcon] = useState("");
  let cardRef = useRef();

  let handleTitleChange = (event) => {
    setTitle(event.target.value);
  };

  let handleTextChange = (event) => {
    setText(event.target.value);
  };

  let handleIconChange = (icon) => {
    setSelectedIcon(icon);
  };

  let handleDownload = async () => {
    if (!cardRef.current) {
      console.error("Card element not found");
      return;
    }
    try {
      let canvas = await html2canvas(cardRef.current, { allowTaint: true });
      let dataURL = canvas.toDataURL("image/png");
      let link = document.createElement("a");
      link.href = dataURL;
      link.download = "questCard.png";
      link.click();
    } catch (error) {
      console.error("Error downloading image:", error);
    }
  };

  return (
    <>
      <main>
        <QuestCard
          title={title}
          text={text}
          ref={cardRef}
          icon={selectedIcon}
        />
        <QuestEditSection
          text={text}
          title={title}
          onTextChange={handleTextChange}
          onTitleChange={handleTitleChange}
          onIconChange={handleIconChange}
          download={handleDownload}
        />
      </main>
    </>
  );
}

export default App;
