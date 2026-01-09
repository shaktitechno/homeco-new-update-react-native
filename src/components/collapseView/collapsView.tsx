import IconImage from 'components/iconImage/iconImage';
import Typography, { TVariant } from 'components/typography/typography';
import Colors from 'constants/colors';
import React, { FC, ReactNode, useState } from 'react';
import { View, Text, TouchableWithoutFeedback, Animated, ViewStyle } from 'react-native';

const CollapsibleView: FC<{
    children: ReactNode,
    sx?: ViewStyle,
    title: string,
    height?: number
    initialHeight?: number
    textVarian?: TVariant
    isOpen?: boolean
}> = ({
    title,
    children,
    height =200,
    textVarian,
    initialHeight = 0,
    isOpen,
    sx }) => {
        const [collapsed, setCollapsed] = useState(isOpen ?? true);
        const [animation] = useState(new Animated.Value(0));

        const toggleCollapse = () => {
            if (collapsed) {
                Animated.timing(animation, {
                    toValue: 1,
                    duration: 200,
                    useNativeDriver: false
                }).start();
            } else {
                Animated.timing(animation, {
                    toValue: initialHeight ?? 0,
                    duration: 200,
                    useNativeDriver: false
                }).start();
            }
            setCollapsed(!collapsed);
        };

        const heightInterpolate = animation.interpolate({
            inputRange: [0, 1],
            outputRange: isOpen ? [height ?? 200, initialHeight ?? 0] : [initialHeight ?? 0, height ?? 200]
        });
        const rotateInterpolate = animation.interpolate({
            inputRange: [0, 1],
            outputRange: isOpen ? ['90deg', '0deg'] : ['0deg', '90deg'],
        });
        // console.log("heightInterpolate", heightInterpolate)
        return (
            <View>
                <TouchableWithoutFeedback onPress={toggleCollapse}>
                    <View style={[{
                        justifyContent: "space-between",
                        flexDirection: "row",
                        alignItems: "center",
                    }, sx]}>
                        <Typography variant={textVarian ?? "h3"} color='black' >
                            {title}
                        </Typography>
                        <Animated.Image
                            source={require("assets/icons/chevron-right-icon.png")}
                            style={{
                                transform: [{ rotate: rotateInterpolate }],
                                width: 24,
                                height: 20
                            }} />
                    </View>
                </TouchableWithoutFeedback>
                <Animated.View style={{
                    height: heightInterpolate,
                    flex: 1,
                    overflow: 'hidden',
                    top: 12,
                }} >
                    {children}
                </Animated.View>
            </View>
        );
    };

export default CollapsibleView;