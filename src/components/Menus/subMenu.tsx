import React, { useContext } from "react";
import { MenuContext } from "./menu";
import classNames from "classnames";
import type { MenuItemProps } from "./menuItem";
import { Icon } from "../Icon/icon";
//import { byPrefixAndName, library } from '@fortawesome/fontawesome-svg-core';
import { fas } from '@fortawesome/free-solid-svg-icons';

export interface SubMenuProps {
  index?: string;
  title: string;
  className?: string;
  children: React.ReactNode;
}

export const SubMenu = (props: SubMenuProps) => {
  const context = useContext(MenuContext);

  const openSubMenus = context.defaultOpenSubMenus as Array<string>;

  const isOpened =
    context.mode === "vertical" && props.index
      ? openSubMenus.includes(props.index)
      : false;

  const [menuOpen, setMenuOpen] = React.useState(isOpened);
  const { index, title, className, children } = props;

  const classes = classNames("menu-item submenu-item", className, {
    "is-active": context.index === index,
    "is-opened": menuOpen,
    "is-vertical": context.mode === "vertical",
  });

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setMenuOpen(!menuOpen);
  };

  let timer: any;
  const handleMouse = (e: React.MouseEvent, toggle: boolean) => {
    clearTimeout(timer);
    e.preventDefault();
    timer = setTimeout(() => {
      setMenuOpen(toggle);
    }, 300);
  };

  const clickEvents =
    context.mode === "vertical" ? { onClick: handleClick } : {};
  const hoverEvents =
    context.mode !== "vertical"
      ? {
          onMouseEnter: (e: React.MouseEvent) => {
            handleMouse(e, true);
          },
          onMouseLeave: (e: React.MouseEvent) => {
            handleMouse(e, false);
          },
        }
      : {};

  const renderChildren = () => {
    const subMenuClasses = classNames("viking-submenu", {
      "menu-opened": menuOpen,
    });

    const childrenComponent = React.Children.map(children, (child, i) => {
      const childElement = child as React.ReactElement<MenuItemProps>;
      const { displayName } = childElement.type as any;
      if (displayName === "MenuItem") {
        return React.cloneElement(childElement, { index: `${index}-${i}` });
      } else {
        console.error("Warning: SubMenu has a child which is not a MenuItem");
      }
    });
    
    return (
      <ul className={subMenuClasses}>{childrenComponent}</ul>
    );
  };

  return (
    <li className={classes} key={index} {...hoverEvents}>
      <div className="submenu-title" onClick={handleClick} {...clickEvents}>
        {title}
        <Icon icon={fas.faArrowDown} theme="primary" className="arrow-icon"/>
      </div>
      {renderChildren()}
    </li>
  );
};

SubMenu.displayName = "SubMenu";
export default SubMenu;
