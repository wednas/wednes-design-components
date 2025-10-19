import { render } from '@testing-library/react'
import { Button } from './button'

test('renders Button component', () => {
  const { getByText } = render(<Button>Click me</Button>);
  expect(getByText('Click me')).toBeInTheDocument();
});