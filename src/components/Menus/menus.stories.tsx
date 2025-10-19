import type { Meta, StoryObj } from "@storybook/react";
import { Menu } from "./menu";
import { MenuItem } from "./menuItem";
import { SubMenu } from "./subMenu";

/**
 * Menu 菜单组件，用于展示导航列表
 *
 * @param defaultIndex 默认选中的菜单项索引
 * @param mode 菜单模式，可选 'horizontal' 或 'vertical'
 * @param defaultOpenSubMenus 默认展开的子菜单索引数组（垂直模式有效）
 * @param onSelect 点击菜单项时触发的回调，返回选中索引
 * @param children 菜单项集合，必须是 MenuItem 或 SubMenu
 */
const meta: Meta<typeof Menu> = {
  title: "Components/Menu",
  component: Menu,
  tags: ["autodocs"], // 开启自动生成文档
  argTypes: {
    mode: {
      control: { type: "select" },
      options: ["horizontal", "vertical"],
      description: "菜单模式（水平 / 垂直）",
    },
    defaultIndex: {
      control: "text",
      description: "默认选中的菜单项索引",
    },
    defaultOpenSubMenus: {
      control: "object",
      description: "默认展开的子菜单索引数组（仅垂直模式有效）",
    },
    onSelect: {
      action: "selected",
      description: "选中菜单项时触发的回调",
    },
  },
  args: {
    mode: "horizontal",
    defaultIndex: "0",
    defaultOpenSubMenus: [],
  },
  parameters: {
    layout: "centered", // 居中展示
  },
  decorators: [
    (Story) => (
      <div style={{ padding: "2rem", backgroundColor: "#f9f9f9" }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof Menu>;

/** 默认水平菜单 */
export const Default: Story = {
  render: (args) => (
    <Menu {...args}>
      <MenuItem>首页</MenuItem>
      <MenuItem>关于我们</MenuItem>
      <SubMenu title="服务">
        <MenuItem>网页设计</MenuItem>
        <MenuItem>移动开发</MenuItem>
        <MenuItem>UI 设计</MenuItem>
      </SubMenu>
      <MenuItem disabled>已禁用</MenuItem>
    </Menu>
  ),
};

/** 垂直菜单 */
export const Vertical: Story = {
  render: (args) => (
    <Menu {...args} mode="vertical" defaultOpenSubMenus={["2"]}>
      <MenuItem>首页</MenuItem>
      <MenuItem>关于我们</MenuItem>
      <SubMenu title="服务">
        <MenuItem>网页设计</MenuItem>
        <MenuItem>移动开发</MenuItem>
        <MenuItem>UI 设计</MenuItem>
      </SubMenu>
      <MenuItem disabled>已禁用</MenuItem>
    </Menu>
  ),
};
