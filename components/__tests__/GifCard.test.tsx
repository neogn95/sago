import { render, screen, waitFor } from '@/__tests__/test-utils'
import userEvent from '@testing-library/user-event'
import GifCard from '../GifCard'
import { mockGifObject } from '@/__tests__/mocks/gif-data'

describe('GifCard', () => {
    const mockOnClick = jest.fn()

    beforeEach(() => {
        jest.clearAllMocks()
    })

    it('should render GIF image', () => {
        render(<GifCard gif={mockGifObject} onClick={mockOnClick} />)

        const image = screen.getByAltText('Test GIF Title')
        expect(image).toBeInTheDocument()
        expect(image).toHaveAttribute('src', mockGifObject.images.fixed_height.url)
    })

    it('should show loading skeleton initially', () => {
        const { container } = render(
            <GifCard gif={mockGifObject} onClick={mockOnClick} />
        )

        const skeleton = container.querySelector('.animate-pulse')
        expect(skeleton).toBeInTheDocument()
    })

    it('should call onClick when card is clicked', async () => {
        const user = userEvent.setup()
        render(<GifCard gif={mockGifObject} onClick={mockOnClick} />)

        const card = screen.getByRole('button')
        await user.click(card)

        expect(mockOnClick).toHaveBeenCalledWith(mockGifObject)
        expect(mockOnClick).toHaveBeenCalledTimes(1)
    })

    it('should call onClick when Enter key is pressed', async () => {
        const user = userEvent.setup()
        render(<GifCard gif={mockGifObject} onClick={mockOnClick} />)

        const card = screen.getByRole('button')
        card.focus()
        await user.keyboard('{Enter}')

        expect(mockOnClick).toHaveBeenCalledWith(mockGifObject)
    })

    it('should call onClick when Space key is pressed', async () => {
        const user = userEvent.setup()
        render(<GifCard gif={mockGifObject} onClick={mockOnClick} />)

        const card = screen.getByRole('button')
        card.focus()
        await user.keyboard(' ')

        expect(mockOnClick).toHaveBeenCalledWith(mockGifObject)
    })

    it('should have proper accessibility attributes', () => {
        render(<GifCard gif={mockGifObject} onClick={mockOnClick} />)

        const card = screen.getByRole('button')
        expect(card).toHaveAttribute('aria-label', 'View Test GIF Title')
        expect(card).toHaveAttribute('tabIndex', '0')
    })

    it('should display GIF title on hover (via CSS)', () => {
        const { container } = render(
            <GifCard gif={mockGifObject} onClick={mockOnClick} />
        )

        const title = screen.getByText('Test GIF Title')
        expect(title).toBeInTheDocument()
        expect(title).toHaveClass('text-white', 'font-semibold')
    })

    it('should display username when available', () => {
        render(<GifCard gif={mockGifObject} onClick={mockOnClick} />)

        const username = screen.getByText('by testuser')
        expect(username).toBeInTheDocument()
    })

    it('should not display username when not available', () => {
        const gifWithoutUsername = { ...mockGifObject, username: undefined }
        render(<GifCard gif={gifWithoutUsername} onClick={mockOnClick} />)

        expect(screen.queryByText(/by /)).not.toBeInTheDocument()
    })

    it('should show "Untitled GIF" when title is empty', () => {
        const gifWithoutTitle = { ...mockGifObject, title: '' }
        render(<GifCard gif={gifWithoutTitle} onClick={mockOnClick} />)

        expect(screen.getByText('Untitled GIF')).toBeInTheDocument()
    })

    it('should have hover effects classes', () => {
        const { container } = render(
            <GifCard gif={mockGifObject} onClick={mockOnClick} />
        )

        const card = container.querySelector('.group')
        expect(card).toHaveClass('hover:scale-105', 'hover:shadow-2xl')
    })

    it('should render error state when image fails to load', async () => {
        render(<GifCard gif={mockGifObject} onClick={mockOnClick} />)

        const image = screen.getByAltText('Test GIF Title')

        // Simulate image error
        const errorEvent = new Event('error')
        image.dispatchEvent(errorEvent)

        // After error, should show error message
        await waitFor(() => {
            expect(screen.getByText('Failed to load')).toBeInTheDocument()
        })
    })

    it('should have gradient overlay on hover', () => {
        const { container } = render(
            <GifCard gif={mockGifObject} onClick={mockOnClick} />
        )

        const overlay = container.querySelector('.bg-gradient-to-t')
        expect(overlay).toBeInTheDocument()
        expect(overlay).toHaveClass('group-hover:opacity-100')
    })
})
