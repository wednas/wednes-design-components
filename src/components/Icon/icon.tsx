import { FontAwesomeIcon, type FontAwesomeIconProps } from "@fortawesome/react-fontawesome"
import classNames from "classnames"

export type ThemeProps = 'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'light' | 'dark'

export interface IconProps extends FontAwesomeIconProps {
  theme?: ThemeProps
}

export const Icon = (props : IconProps) => {
  const { theme = 'primary', className, ...restProps } = props
  const classes = classNames('viking-icon', className, {
    [`icon-${theme}`]: theme
  })

  return (
    <FontAwesomeIcon className={classes} {...restProps} />
  )
}
