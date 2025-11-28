import styles from "../styles/QuestEditSection.module.css";
import icons from "../assets/icons";

const QuestEditSection = ({
  text,
  title,
  onTextChange,
  onTitleChange,
  onIconChange,
  download,
}) => {
  return (
    <div className={styles.form}>
      <div className={styles.description}>
        <p>
          Hey, here you can use this template to generate yourself a quest!
          <br />
          <br />I am a huge fan of The Elder Scrolls IV Oblivion and I have
          created this app as a tribute to this glorious game! In current, demo
          version, it's made for desktop resolution.
          <span> I am not owner of used textures.</span>
          <br />
          <br />
          Farewell.
        </p>
      </div>
      <div className={styles.editor}>
        <div className={styles.field}>
          <label htmlFor="quest-title" className={styles.label}>
            Title:
          </label>
          <input
            type="text"
            id="quest-title"
            value={title}
            placeholder="Quest title"
            onChange={onTitleChange}
            className={styles.inputText}
          />
        </div>
        <div className={styles.field}>
          <label htmlFor="quest-date" className={styles.label}>
            Date:
          </label>
          <input
            type="text"
            id="quest-date"
            placeholder="Quest date"
            className={styles.inputText}
          />
        </div>
        <div className={styles.field}>
          <label htmlFor="quest-description" className={styles.label}>
            Description:
          </label>
          <textarea
            id="quest-description"
            value={text}
            placeholder="Quest description"
            onChange={onTextChange}
            maxLength="1400"
            rows="8"
            className={styles.textarea}
          />{" "}
        </div>
        <div className={styles.icons}>
          {icons.map((icon) => (
            <img
              key={icon.src}
              src={icon.src}
              alt={icon.name}
              onClick={() => onIconChange(icon)}
              className={styles.icon}
            />
          ))}
        </div>
        <input
          type="button"
          value="Download"
          className={styles.button}
          onClick={download}
        />
      </div>
    </div>
  );
};

export default QuestEditSection;
