import React from 'react'
import { Platform } from 'react-native'
import { render } from '@testing-library/react-native'
import FastImage from './index'

it('forwards clearBufferWhenStopped to the iOS image view', () => {
    const previous = Platform.OS
    try {
        Platform.OS = 'ios'
        const { getByTestId, rerender } = render(
            <FastImage
                testID="preview"
                source={{ uri: 'https://example.org/photo.jpg' }}
                clearBufferWhenStopped={true}
            />,
        )
        expect(getByTestId('preview').props.clearBufferWhenStopped).toBe(true)
        rerender(<FastImage testID="preview" />)
        expect(
            getByTestId('preview').props.clearBufferWhenStopped,
        ).toBeUndefined()
        Platform.OS = 'android'
        rerender(<FastImage testID="preview" clearBufferWhenStopped={true} />)
        expect(
            getByTestId('preview').props.clearBufferWhenStopped,
        ).toBeUndefined()
    } finally {
        Platform.OS = previous
    }
})
