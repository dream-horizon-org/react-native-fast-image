import React from 'react'
import { Platform } from 'react-native'
import { render } from '@testing-library/react-native'
import FastImage from './index'

it('forwards thumbnailPixelSize to the iOS image view', () => {
    const previous = Platform.OS
    try {
        Platform.OS = 'ios'
        const { getByTestId, rerender } = render(
            <FastImage
                testID="preview"
                source={{ uri: 'https://example.org/photo.jpg' }}
                thumbnailPixelSize={240}
            />,
        )
        expect(getByTestId('preview').props.thumbnailPixelSize).toBe(240)
        rerender(<FastImage testID="preview" />)
        expect(getByTestId('preview').props.thumbnailPixelSize).toBeUndefined()
        Platform.OS = 'android'
        rerender(<FastImage testID="preview" thumbnailPixelSize={240} />)
        expect(getByTestId('preview').props.thumbnailPixelSize).toBeUndefined()
    } finally {
        Platform.OS = previous
    }
})
