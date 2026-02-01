import { render, screen, waitFor } from '@/__tests__/test-utils'
import userEvent from '@testing-library/user-event'
import SearchBar from '../SearchBar'

describe('SearchBar', () => {
    const mockOnSearch = jest.fn()

    beforeEach(() => {
        jest.clearAllMocks()
        jest.useFakeTimers()
    })

    afterEach(() => {
        jest.runOnlyPendingTimers()
        jest.useRealTimers()
    })

    it('should render search input', () => {
        render(<SearchBar onSearch={mockOnSearch} />)

        const input = screen.getByPlaceholderText('Search for GIFs...')
        expect(input).toBeInTheDocument()
        expect(input).toHaveAttribute('type', 'text')
    })

    it('should handle user input', async () => {
        const user = userEvent.setup({ delay: null })
        render(<SearchBar onSearch={mockOnSearch} />)

        const input = screen.getByPlaceholderText('Search for GIFs...')
        await user.type(input, 'cats')

        expect(input).toHaveValue('cats')
    })

    it('should debounce search callback', async () => {
        const user = userEvent.setup({ delay: null })
        render(<SearchBar onSearch={mockOnSearch} />)

        const input = screen.getByPlaceholderText('Search for GIFs...')
        await user.type(input, 'cats')

        // Should not call immediately
        expect(mockOnSearch).not.toHaveBeenCalled()

        // Fast-forward time by 300ms (debounce delay)
        jest.advanceTimersByTime(300)

        // Now it should have been called
        await waitFor(() => {
            expect(mockOnSearch).toHaveBeenCalledWith('cats')
        })
    })

    it('should show clear button when input has value', async () => {
        const user = userEvent.setup({ delay: null })
        render(<SearchBar onSearch={mockOnSearch} />)

        const input = screen.getByPlaceholderText('Search for GIFs...')

        // Initially no clear button
        expect(screen.queryByLabelText('Clear search')).not.toBeInTheDocument()

        // Type something
        await user.type(input, 'test')

        // Clear button should appear
        expect(screen.getByLabelText('Clear search')).toBeInTheDocument()
    })

    it('should clear input when clear button is clicked', async () => {
        const user = userEvent.setup({ delay: null })
        render(<SearchBar onSearch={mockOnSearch} />)

        const input = screen.getByPlaceholderText('Search for GIFs...')
        await user.type(input, 'test')

        const clearButton = screen.getByLabelText('Clear search')
        await user.click(clearButton)

        expect(input).toHaveValue('')
        expect(mockOnSearch).toHaveBeenCalledWith('')
    })

    it('should show loading indicator when isLoading is true', () => {
        const { container } = render(<SearchBar onSearch={mockOnSearch} isLoading={true} />)

        // Loading spinner should be visible
        const spinner = container.querySelector('.animate-spin')
        expect(spinner).toBeInTheDocument()
    })

    it('should not show clear button when loading', async () => {
        const user = userEvent.setup({ delay: null })
        render(<SearchBar onSearch={mockOnSearch} isLoading={true} />)

        const input = screen.getByPlaceholderText('Search for GIFs...')
        await user.type(input, 'test')

        expect(screen.queryByLabelText('Clear search')).not.toBeInTheDocument()
    })

    it('should submit form on Enter key', async () => {
        const user = userEvent.setup({ delay: null })
        render(<SearchBar onSearch={mockOnSearch} />)

        const input = screen.getByPlaceholderText('Search for GIFs...')
        await user.type(input, 'cats')
        await user.keyboard('{Enter}')

        expect(mockOnSearch).toHaveBeenCalledWith('cats')
    })

    it('should have proper accessibility attributes', () => {
        render(<SearchBar onSearch={mockOnSearch} />)

        const input = screen.getByPlaceholderText('Search for GIFs...')
        expect(input).toHaveAttribute('aria-label', 'Search for GIFs')
        expect(input).toHaveAttribute('autocomplete', 'off')
    })

    it('should have search icon', () => {
        const { container } = render(<SearchBar onSearch={mockOnSearch} />)
        const searchIcon = container.querySelector('svg')
        expect(searchIcon).toBeInTheDocument()
    })
})
