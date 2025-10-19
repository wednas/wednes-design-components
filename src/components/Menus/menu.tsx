import classNames from "classnames";
import React, { createContext, useState } from "react";
import type { MenuItemProps } from "./menuItem";

type SelectCallback = (selectedIndex:string) => void;

type MenuMode = "horizontal" | "vertical";
export interface MenuProps {
  defaultIndex?: string;
  className?: string;
  mode?: MenuMode;
  style?: React.CSSProperties;
  onSelect?: SelectCallback;
  children: React.ReactNode;
  defaultOpenSubMenus?: string[];
}

interface IMenuContext {
  index: string;
  onSelect?: SelectCallback;
  mode?: MenuMode;
  defaultOpenSubMenus?: string[];
}

export const MenuContext = createContext<IMenuContext>({ index:' 0' });

export const Menu = (props: MenuProps) => {
  const {
    className,
    mode = "horizontal",
    style,
    children,
    defaultIndex = '0',
    onSelect,
    defaultOpenSubMenus = [],
  } = props;
  const classes = classNames("menu", className, {
    "menu-vertical": mode === "vertical",
    "menu-horizontal": mode !== "vertical",
  });

  const [currentActive, setcurrentActive] = useState(defaultIndex);

  function handleClick(index: string) {
    setcurrentActive(index);
    console.log(index);
    if (onSelect) {
      onSelect(index);
    }
  }

  const passedContext: IMenuContext = {
    index: currentActive ? currentActive : '0',
    onSelect: handleClick,
    mode: mode,
    defaultOpenSubMenus: defaultOpenSubMenus,
  };

  const renderChilden = () => {
    return React.Children.map(children, (child, index) => {
      const childElement = child as React.ReactElement<MenuItemProps>;
      const { displayName } = childElement.type as any;
      if (displayName === "MenuItem" || displayName === "SubMenu") {
        return React.cloneElement(childElement, { index: index.toString() });
      } else {
        console.error(
          "Warning: Menu has a child which is not a MenuItem component"
        );
      } 
    });
  }


  return (
    <ul className={classes} style={style}>
      <MenuContext.Provider value={passedContext}>
        {renderChilden()}
      </MenuContext.Provider>
    </ul>
  );
};
