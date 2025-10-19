import { Menu } from "./components/Menus/menu";
import { MenuItem } from "./components/Menus/menuItem";
import SubMenu from "./components/Menus/subMenu";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { fas } from "@fortawesome/free-solid-svg-icons";
function App() {
  return (
    <>
      <br />
      {/* Example: use a valid icon name or imported icon definition */}
      <FontAwesomeIcon icon={fas.faCoffee} size='lg' spin/>
      <Menu mode="vertical" defaultOpenSubMenus={['3']}>
        <MenuItem disabled>111</MenuItem>
        <MenuItem>222</MenuItem>
        <MenuItem>333</MenuItem>
        <SubMenu title="下拉菜单">
          <MenuItem>下拉菜单1</MenuItem>
          <MenuItem>下拉菜单2</MenuItem>
          <MenuItem>下拉菜单3</MenuItem>
        </SubMenu>
        <MenuItem>333</MenuItem>
      </Menu>
    </>
  );
}

export default App;
