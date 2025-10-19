import classNames from "classnames"
import { useContext } from "react";
import { MenuContext } from "./menu";

export type MenuItemProps = {
  index?: string;
  disabled?: boolean; 
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}



export const MenuItem = ( props:MenuItemProps) => {
  const { index, disabled, className, style, children } = props;
  const context = useContext(MenuContext);


  const classes = classNames("menu-item", className, {
    "is-disabled": disabled,
    "is-active": context.index === index
  });

  function handleClick() {
    if(context.onSelect && !disabled  && (typeof index === 'string')) {
      context.onSelect(index)
    } 
  }

  return (
    <li className={classes} style={style} onClick={handleClick}>
      {children}
    </li>
  )
}

MenuItem.displayName = "MenuItem"
export default MenuItem