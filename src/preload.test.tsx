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
        preload: jest.fn(),
    },
}))

const native = require('./NativeFastImageViewModule').default
afterEach(() => {
    jest.clearAllMocks()
    Platform.OS = 'ios'
})

it('only marks explicit Android disk preloads and leaves sources intact', () => {
    const sources = [{ uri: 'https://example.org/image.jpg' }]
    Platform.OS = 'android'
    FastImage.preload(sources)
    FastImage.preload(sources, { cacheStrategy: 'disk' })
    Platform.OS = 'ios'
    FastImage.preload(sources, { cacheStrategy: 'disk' })
    expect(native.preload.mock.calls).toEqual([
        [sources],
        [[{ ...sources[0], diskOnly: true }]],
        [sources],
    ])
    expect(sources[0]).not.toHaveProperty('diskOnly')
})
