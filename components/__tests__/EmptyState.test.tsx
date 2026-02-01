import { render, screen } from '@/__tests__/test-utils'
import EmptyState from '../EmptyState'

describe('EmptyState', () => {
    describe('initial state', () => {
        it('should render initial state correctly', () => {
            render(<EmptyState type="initial" />)

            expect(screen.getByText('🔍')).toBeInTheDocument()
            expect(screen.getByText('Search for GIFs')).toBeInTheDocument()
            expect(
                screen.getByText('Enter a keyword above to discover amazing GIFs')
            ).toBeInTheDocument()
        })

        it('should have bounce animation', () => {
            const { container } = render(<EmptyState type="initial" />)
            const emoji = container.querySelector('.animate-bounce')
            expect(emoji).toBeInTheDocument()
        })
    })

    describe('no-results state', () => {
        it('should render no-results state without query', () => {
            render(<EmptyState type="no-results" />)

            expect(screen.getByText('😕')).toBeInTheDocument()
            expect(screen.getByText('No GIFs Found')).toBeInTheDocument()
            expect(
                screen.getByText('No results found. Try a different search term.')
            ).toBeInTheDocument()
        })

        it('should render no-results state with query', () => {
            render(<EmptyState type="no-results" query="cats" />)

            expect(screen.getByText('No GIFs Found')).toBeInTheDocument()
            expect(
                screen.getByText(/No results found for "cats"/)
            ).toBeInTheDocument()
        })
    })

    describe('error state', () => {
        it('should render error state with default message', () => {
            render(<EmptyState type="error" />)

            expect(screen.getByText('⚠️')).toBeInTheDocument()
            expect(screen.getByText('Oops! Something went wrong')).toBeInTheDocument()
            expect(
                screen.getByText('Failed to load GIFs. Please try again later.')
            ).toBeInTheDocument()
        })

        it('should render error state with custom message', () => {
            render(<EmptyState type="error" message="Custom error message" />)

            expect(screen.getByText('Oops! Something went wrong')).toBeInTheDocument()
            expect(screen.getByText('Custom error message')).toBeInTheDocument()
        })
    })

    describe('styling', () => {
        it('should have correct text styles', () => {
            render(<EmptyState type="initial" />)

            const title = screen.getByText('Search for GIFs')
            expect(title).toHaveClass('text-2xl', 'font-bold')
        })

        it('should center content', () => {
            const { container } = render(<EmptyState type="initial" />)
            const wrapper = container.firstChild
            expect(wrapper).toHaveClass('flex', 'flex-col', 'items-center')
        })
    })
})
