import { debounce, cn } from '../utils'

describe('debounce', () => {
    beforeEach(() => {
        jest.useFakeTimers()
    })

    afterEach(() => {
        jest.runOnlyPendingTimers()
        jest.useRealTimers()
    })

    it('should delay function execution', () => {
        const mockFn = jest.fn()
        const debouncedFn = debounce(mockFn, 300)

        debouncedFn('test')
        expect(mockFn).not.toHaveBeenCalled()

        jest.advanceTimersByTime(300)
        expect(mockFn).toHaveBeenCalledWith('test')
        expect(mockFn).toHaveBeenCalledTimes(1)
    })

    it('should cancel previous calls when called multiple times', () => {
        const mockFn = jest.fn()
        const debouncedFn = debounce(mockFn, 300)

        debouncedFn('first')
        jest.advanceTimersByTime(100)
        debouncedFn('second')
        jest.advanceTimersByTime(100)
        debouncedFn('third')

        expect(mockFn).not.toHaveBeenCalled()

        jest.advanceTimersByTime(300)
        expect(mockFn).toHaveBeenCalledWith('third')
        expect(mockFn).toHaveBeenCalledTimes(1)
    })

    it('should handle multiple arguments', () => {
        const mockFn = jest.fn()
        const debouncedFn = debounce(mockFn, 300)

        debouncedFn('arg1', 'arg2', 'arg3')
        jest.advanceTimersByTime(300)

        expect(mockFn).toHaveBeenCalledWith('arg1', 'arg2', 'arg3')
    })

    it('should work with different wait times', () => {
        const mockFn = jest.fn()
        const debouncedFn = debounce(mockFn, 500)

        debouncedFn('test')
        jest.advanceTimersByTime(400)
        expect(mockFn).not.toHaveBeenCalled()

        jest.advanceTimersByTime(100)
        expect(mockFn).toHaveBeenCalledWith('test')
    })
})

describe('cn', () => {
    it('should merge class names', () => {
        expect(cn('class1', 'class2', 'class3')).toBe('class1 class2 class3')
    })

    it('should filter out falsy values', () => {
        expect(cn('class1', false, 'class2', null, 'class3', undefined)).toBe(
            'class1 class2 class3'
        )
    })

    it('should handle empty input', () => {
        expect(cn()).toBe('')
    })

    it('should handle all falsy values', () => {
        expect(cn(false, null, undefined)).toBe('')
    })

    it('should handle single class name', () => {
        expect(cn('single-class')).toBe('single-class')
    })

    it('should handle conditional class names', () => {
        const isActive = true
        const isDisabled = false

        expect(cn('base', isActive && 'active', isDisabled && 'disabled')).toBe(
            'base active'
        )
    })
})
