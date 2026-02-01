import { render, screen } from '@/__tests__/test-utils'
import GifGrid from '../GifGrid'
import { mockGifObject, mockGifObject2 } from '@/__tests__/mocks/gif-data'

describe('GifGrid', () => {
    const mockOnGifClick = jest.fn()

    beforeEach(() => {
        jest.clearAllMocks()
    })

    it('should render grid of GIFs', () => {
        render(
            <GifGrid
                gifs={[mockGifObject, mockGifObject2]}
                onGifClick={mockOnGifClick}
            />
        )

        expect(screen.getByText('Test GIF Title')).toBeInTheDocument()
        expect(screen.getByText('Another Test GIF')).toBeInTheDocument()
    })

    it('should render nothing when gifs array is empty', () => {
        const { container } = render(
            <GifGrid gifs={[]} onGifClick={mockOnGifClick} />
        )

        expect(container.firstChild).toBeNull()
    })

    it('should apply grid layout classes', () => {
        const { container } = render(
            <GifGrid
                gifs={[mockGifObject, mockGifObject2]}
                onGifClick={mockOnGifClick}
            />
        )

        const grid = container.querySelector('.grid')
        expect(grid).toBeInTheDocument()
        expect(grid).toHaveClass(
            'grid-cols-1',
            'sm:grid-cols-2',
            'lg:grid-cols-3',
            'xl:grid-cols-4'
        )
    })

    it('should have proper spacing between items', () => {
        const { container } = render(
            <GifGrid
                gifs={[mockGifObject, mockGifObject2]}
                onGifClick={mockOnGifClick}
            />
        )

        const grid = container.querySelector('.grid')
        expect(grid).toHaveClass('gap-6')
    })

    it('should apply staggered animation delays', () => {
        const { container } = render(
            <GifGrid
                gifs={[mockGifObject, mockGifObject2]}
                onGifClick={mockOnGifClick}
            />
        )

        const animatedDivs = container.querySelectorAll('.animate-fadeIn')
        expect(animatedDivs).toHaveLength(2)

        // Check that animation delays are applied
        const firstDiv = animatedDivs[0] as HTMLElement
        const secondDiv = animatedDivs[1] as HTMLElement

        expect(firstDiv.style.animationDelay).toBe('0s')
        expect(secondDiv.style.animationDelay).toBe('0.05s')
    })

    it('should render correct number of GIF cards', () => {
        const manyGifs = Array(10).fill(mockGifObject).map((gif, index) => ({
            ...gif,
            id: `gif-${index}`,
        }))

        render(<GifGrid gifs={manyGifs} onGifClick={mockOnGifClick} />)

        const cards = screen.getAllByRole('button')
        expect(cards).toHaveLength(10)
    })

    it('should have responsive container', () => {
        const { container } = render(
            <GifGrid
                gifs={[mockGifObject, mockGifObject2]}
                onGifClick={mockOnGifClick}
            />
        )

        const wrapper = container.querySelector('.max-w-7xl')
        expect(wrapper).toBeInTheDocument()
        expect(wrapper).toHaveClass('mx-auto', 'px-4')
    })

    it('should pass onGifClick to GifCard components', async () => {
        const { container } = render(
            <GifGrid
                gifs={[mockGifObject]}
                onGifClick={mockOnGifClick}
            />
        )

        const card = screen.getByRole('button')
        card.click()

        expect(mockOnGifClick).toHaveBeenCalledWith(mockGifObject)
    })
})
