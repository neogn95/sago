import { render, screen } from '@/__tests__/test-utils'
import LoadingSpinner from '../LoadingSpinner'

describe('LoadingSpinner', () => {
    it('should render with default size', () => {
        render(<LoadingSpinner />)
        const spinner = screen.getByRole('status')
        expect(spinner).toBeInTheDocument()
        expect(screen.getByText('Loading...')).toBeInTheDocument()
    })

    it('should render with small size', () => {
        const { container } = render(<LoadingSpinner size="sm" />)
        const spinnerDiv = container.querySelector('.w-6')
        expect(spinnerDiv).toBeInTheDocument()
    })

    it('should render with medium size', () => {
        const { container } = render(<LoadingSpinner size="md" />)
        const spinnerDiv = container.querySelector('.w-10')
        expect(spinnerDiv).toBeInTheDocument()
    })

    it('should render with large size', () => {
        const { container } = render(<LoadingSpinner size="lg" />)
        const spinnerDiv = container.querySelector('.w-16')
        expect(spinnerDiv).toBeInTheDocument()
    })

    it('should apply custom className', () => {
        const { container } = render(<LoadingSpinner className="custom-class" />)
        const wrapper = container.querySelector('.custom-class')
        expect(wrapper).toBeInTheDocument()
    })

    it('should have accessibility label', () => {
        render(<LoadingSpinner />)
        const spinner = screen.getByRole('status')
        expect(spinner).toHaveAttribute('aria-label', 'Loading')
    })

    it('should have screen reader text', () => {
        render(<LoadingSpinner />)
        expect(screen.getByText('Loading...')).toHaveClass('sr-only')
    })
})
