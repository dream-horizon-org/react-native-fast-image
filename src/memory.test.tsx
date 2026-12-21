import { Platform } from 'react-native'
import FastImage from './index'

jest.mock('react-native', () => ({
    Platform: { OS: 'ios' },
    StyleSheet: { create: (styles: object) => styles },
    requireNativeComponent: () => 'FastImageView',
    NativeModules: {
        FastImageViewModule: require('./NativeFastImageViewModule').default,
    },
}))
jest.mock('./FastImageViewNativeComponent', () => 'FastImageView')
jest.mock('./NativeFastImageViewModule', () => ({
    __esModule: true,
    default: {
        setMemoryCacheLimitIOS: jest.fn(),
    },
}))

const native = require('./NativeFastImageViewModule').default
afterEach(() => {
    jest.clearAllMocks()
    Platform.OS = 'ios'
})

describe('setMemoryCacheLimitIOS', () => {
    it('sets the shared budget and allows resetting it', async () => {
        Platform.OS = 'ios'
        await FastImage.setMemoryCacheLimitIOS(64 * 1024 * 1024)
        await FastImage.setMemoryCacheLimitIOS(0)
        expect(native.setMemoryCacheLimitIOS.mock.calls).toEqual([
            [67108864],
            [0],
        ])
    })

    it('rejects unsupported platforms', async () => {
        Platform.OS = 'android'
        await expect(FastImage.setMemoryCacheLimitIOS(0)).rejects.toThrow('iOS')
    })

    it('rejects invalid limits before calling native code', async () => {
        Platform.OS = 'ios'
        for (const bytes of [-1, 1.5, NaN, Infinity, 2 ** 53]) {
            await expect(
                FastImage.setMemoryCacheLimitIOS(bytes),
            ).rejects.toThrow(RangeError)
        }
    })
})
