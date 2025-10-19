import type { Meta, StoryObj } from "@storybook/react";
import { Input } from './input';

const meta: Meta<typeof Input> = {
  title: 'components/Input',
  id: 'Input',
  tags: ["autodocs"],
  component: Input,
  decorators: [
    (Story) => (
      <div style={{ width: '350px' }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;

type Story = StoryObj<typeof Input>;

export const ADefault: Story = {
  args: {
    placeholder: '漂亮的 Input',
  },
  storyName: '默认的 Input',
};

export const BDisabled: Story = {
  args: {
    placeholder: 'disabled input',
    disabled: true,
  },
  storyName: '被禁用的 Input',
};

export const CIcon: Story = {
  args: {
    placeholder: 'input with icon',
    icon: 'search',
  },
  storyName: '带图标的 Input',
};

// 对于多个组件展示，可以直接用 render
export const DSizeInput: Story = {
  render: () => (
    <>
      <Input defaultValue="large size" size="lg" />
      <Input placeholder="small size" size="sm" />
    </>
  ),
  storyName: '大小不同的 Input',
};

export const EPandInput: Story = {
  render: () => (
    <>
      <Input defaultValue="prepend text" prepend="https://" />
      <Input defaultValue="google" append=".com" />
    </>
  ),
  storyName: '带前后缀的 Input',
};
