// Dynamically import all icons from the icons folder
const iconModules = import.meta.glob("./icons/*.png", { eager: true });

// Extract the icon paths and create an array
const icons = Object.entries(iconModules).map(([path, module]) => ({
  name: path.replace("./icons/", "").replace(".png", ""),
  src: module.default,
}));

export default icons;
