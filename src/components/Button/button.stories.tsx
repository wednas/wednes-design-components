import type { Meta, StoryObj } from "@storybook/react";
import { Button, ButtonSizes, ButtonTypes } from "./button";

const meta: Meta<typeof Button> = {
  title: "Components/Button",
  component: Button,
  tags: ["autodocs"],
  argTypes: {
    btnType: {
      control: { type: "select" },
      options: Object.values(ButtonTypes),
      description: "按钮类型",
    },
    size: {
      control: { type: "select" },
      options: Object.values(ButtonSizes),
      description: "按钮尺寸",
    },
    disabled: {
      control: "boolean",
      description: "是否禁用",
    },
    href: {
      control: "text",
      description: "link 类型按钮的跳转链接",
    },
    children: {
      control: "text",
      description: "按钮内容",
    },
  },
  args: {
    children: "按钮",
    btnType: "default",
    size: "lg",
    disabled: false,
  },
  
};

export default meta;
type Story = StoryObj<typeof Button>;

/** 默认按钮 */
export const Default: Story = {};

/** 不同尺寸的按钮 */
export const Sizes: Story = {
  render: (args) => (
    <div style={{ display: "flex", gap: "1rem" }}>
      <Button {...args} size="sm">小按钮</Button>
      <Button {...args} size="lg">大按钮</Button>
    </div>
  ),
};

/** 不同类型的按钮 */
export const Types: Story = {
  render: (args) => (
    <div style={{ display: "flex", gap: "1rem" }}>
      <Button {...args} btnType="default">默认</Button>
      <Button {...args} btnType="primary">主要</Button>
      <Button {...args} btnType="danger">危险</Button>
      <Button {...args} btnType="link" href="https://example.com">链接</Button>
    </div>
  ),
};
