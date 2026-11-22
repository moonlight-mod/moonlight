import register from "../../../../../registry";
import { mapCssExport } from "../../../../../utils";

type Exports = {
  container: string;
};
export default Exports;

register((moonmap) => {
  const name = "discord/modules/forums/web/SortMenu.css";
  moonmap.register({
    name,
    // theres no way to have this actually be non-breaking anymore, this is the only class
    // there are currently 37 modules that are just a single class of container
    // adryd: you can find this class on the popout for the sort menu on forum channels
    find: '"container_medo7F"',
    process({ id }) {
      moonmap.addModule(id, name);

      mapCssExport(moonmap, name, "container");

      return true;
    }
  });
});
