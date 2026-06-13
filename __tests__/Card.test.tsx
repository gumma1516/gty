import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import React from 'react';
import Card from '../components/common/Card';

describe('Card component', () => {
  it('renders children', () => {
    render(<Card><p>Card content</p></Card>);
    expect(screen.getByText('Card content')).toBeInTheDocument();
  });

  it('renders the title when provided', () => {
    render(<Card title="Test Title"><p>Content</p></Card>);
    expect(screen.getByText('Test Title')).toBeInTheDocument();
  });

  it('does not render a title section when title is not provided', () => {
    const { container } = render(<Card><p>No title</p></Card>);
    const titleSection = container.querySelector('.border-b');
    expect(titleSection).toBeNull();
  });

  it('applies additional className', () => {
    const { container } = render(<Card className="custom-class"><p>Test</p></Card>);
    expect(container.firstChild).toHaveClass('custom-class');
  });

  it('renders an icon alongside the title', () => {
    const icon = <span data-testid="test-icon">Icon</span>;
    render(<Card title="With Icon" icon={icon}><p>Content</p></Card>);
    expect(screen.getByTestId('test-icon')).toBeInTheDocument();
    expect(screen.getByText('With Icon')).toBeInTheDocument();
  });

  it('has default styling classes', () => {
    const { container } = render(<Card><p>Styled</p></Card>);
    expect(container.firstChild).toHaveClass('bg-surface', 'rounded-lg', 'border', 'border-border');
  });
});
