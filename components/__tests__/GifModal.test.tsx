import { render, screen, waitFor } from '@/__tests__/test-utils'
import userEvent from '@testing-library/user-event'
import GifModal from '../GifModal'
import { mockGifObject } from '@/__tests__/mocks/gif-data'

// Mock clipboard API
Object.assign(navigator, {
    clipboard: {
        writeText: jest.fn(),
    },
})

// Mock window.alert
global.alert = jest.fn()

describe('GifModal', () => {
    const mockOnClose = jest.fn()

    beforeEach(() => {
        jest.clearAllMocks()
        document.body.style.overflow = 'unset'
    })

    it('should not render when isOpen is false', () => {
        const { container } = render(
            <GifModal gif={mockGifObject} isOpen={false} onClose={mockOnClose} />
        )

        expect(container.firstChild).toBeNull()
    })

    it('should not render when gif is null', () => {
        const { container } = render(
            <GifModal gif={null} isOpen={true} onClose={mockOnClose} />
        )

        expect(container.firstChild).toBeNull()
    })

    it('should render when isOpen is true and gif is provided', () => {
        render(
            <GifModal gif={mockGifObject} isOpen={true} onClose={mockOnClose} />
        )

        expect(screen.getByRole('dialog')).toBeInTheDocument()
        expect(screen.getByText('Test GIF Title')).toBeInTheDocument()
    })

    it('should display GIF image', () => {
        render(
            <GifModal gif={mockGifObject} isOpen={true} onClose={mockOnClose} />
        )

        const image = screen.getByAltText('Test GIF Title')
        expect(image).toBeInTheDocument()
        expect(image).toHaveAttribute('src', mockGifObject.images.original.url)
    })

    it('should display GIF details', () => {
        render(
            <GifModal gif={mockGifObject} isOpen={true} onClose={mockOnClose} />
        )

        expect(screen.getByText('Test GIF Title')).toBeInTheDocument()
        expect(screen.getByText((content, element) => {
            return element?.textContent === 'by testuser'
        })).toBeInTheDocument()
        expect(screen.getByText(/480 × 270/)).toBeInTheDocument()
    })

    it('should not display username when not available', () => {
        const gifWithoutUsername = { ...mockGifObject, username: undefined }
        render(
            <GifModal gif={gifWithoutUsername} isOpen={true} onClose={mockOnClose} />
        )

        expect(screen.queryByText(/by /)).not.toBeInTheDocument()
    })

    it('should close when close button is clicked', async () => {
        const user = userEvent.setup()
        render(
            <GifModal gif={mockGifObject} isOpen={true} onClose={mockOnClose} />
        )

        const closeButton = screen.getByLabelText('Close modal')
        await user.click(closeButton)

        expect(mockOnClose).toHaveBeenCalledTimes(1)
    })

    it('should close when backdrop is clicked', async () => {
        const user = userEvent.setup()
        render(
            <GifModal gif={mockGifObject} isOpen={true} onClose={mockOnClose} />
        )

        const backdrop = screen.getByRole('dialog')
        await user.click(backdrop)

        expect(mockOnClose).toHaveBeenCalledTimes(1)
    })

    it('should not close when modal content is clicked', async () => {
        const user = userEvent.setup()
        render(
            <GifModal gif={mockGifObject} isOpen={true} onClose={mockOnClose} />
        )

        const title = screen.getByText('Test GIF Title')
        await user.click(title)

        expect(mockOnClose).not.toHaveBeenCalled()
    })

    it('should close when Escape key is pressed', async () => {
        const user = userEvent.setup()
        render(
            <GifModal gif={mockGifObject} isOpen={true} onClose={mockOnClose} />
        )

        await user.keyboard('{Escape}')

        await waitFor(() => {
            expect(mockOnClose).toHaveBeenCalledTimes(1)
        })
    })

    it('should prevent body scroll when open', () => {
        render(
            <GifModal gif={mockGifObject} isOpen={true} onClose={mockOnClose} />
        )

        expect(document.body.style.overflow).toBe('hidden')
    })

    it('should restore body scroll when closed', () => {
        const { rerender } = render(
            <GifModal gif={mockGifObject} isOpen={true} onClose={mockOnClose} />
        )

        expect(document.body.style.overflow).toBe('hidden')

        rerender(
            <GifModal gif={mockGifObject} isOpen={false} onClose={mockOnClose} />
        )

        expect(document.body.style.overflow).toBe('unset')
    })

    it('should copy link to clipboard when Copy Link button is clicked', async () => {
        const user = userEvent.setup()
        const writeTextMock = jest.fn().mockResolvedValue(undefined)
        Object.assign(navigator.clipboard, { writeText: writeTextMock })

        render(
            <GifModal gif={mockGifObject} isOpen={true} onClose={mockOnClose} />
        )

        const copyButton = screen.getByText(/Copy Link/)
        await user.click(copyButton)

        expect(writeTextMock).toHaveBeenCalledWith(mockGifObject.url)
        expect(global.alert).toHaveBeenCalledWith('Link copied to clipboard!')
    })

    it('should handle clipboard copy error', async () => {
        const user = userEvent.setup()
        const consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation()
        const writeTextMock = jest.fn().mockRejectedValue(new Error('Clipboard error'))
        Object.assign(navigator.clipboard, { writeText: writeTextMock })

        render(
            <GifModal gif={mockGifObject} isOpen={true} onClose={mockOnClose} />
        )

        const copyButton = screen.getByText(/Copy Link/)
        await user.click(copyButton)

        await waitFor(() => {
            expect(consoleErrorSpy).toHaveBeenCalledWith(
                'Failed to copy link:',
                expect.any(Error)
            )
        })

        consoleErrorSpy.mockRestore()
    })

    it('should have link to view on Giphy', () => {
        render(
            <GifModal gif={mockGifObject} isOpen={true} onClose={mockOnClose} />
        )

        const giphyLink = screen.getByText(/View on Giphy/)
        expect(giphyLink).toHaveAttribute('href', mockGifObject.url)
        expect(giphyLink).toHaveAttribute('target', '_blank')
        expect(giphyLink).toHaveAttribute('rel', 'noopener noreferrer')
    })

    it('should have proper accessibility attributes', () => {
        render(
            <GifModal gif={mockGifObject} isOpen={true} onClose={mockOnClose} />
        )

        const dialog = screen.getByRole('dialog')
        expect(dialog).toHaveAttribute('aria-modal', 'true')
        expect(dialog).toHaveAttribute('aria-labelledby', 'modal-title')
    })

    it('should have backdrop blur effect', () => {
        const { container } = render(
            <GifModal gif={mockGifObject} isOpen={true} onClose={mockOnClose} />
        )

        const backdrop = container.querySelector('.backdrop-blur-md')
        expect(backdrop).toBeInTheDocument()
    })
})
