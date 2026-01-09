import Box from 'components/box/box';
import IconImage from 'components/iconImage/iconImage';
import Typography, { TVariant } from 'components/typography/typography';
import Colors from 'constants/colors';
import React, { FC, ReactNode, useState } from 'react';
import { View, Text, TouchableWithoutFeedback, Animated, ViewStyle, Image } from 'react-native';

const CollapsibleViewPlusMines: FC<{
    children: ReactNode,
    sx?: ViewStyle,
    title: string,
    height?: number,
    textVarian?: TVariant,
    isOpen?: boolean,
    initialHeight?: number,
    iconText?: string,

}> = ({
    title,
    children,
    height,
    textVarian,
    isOpen,
    initialHeight,
    iconText,

    sx }) => {
        const [collapsed, setCollapsed] = useState(isOpen ?? true);
        const [animation] = useState(new Animated.Value(0));

        const toggleCollapse = () => {
            if (collapsed) {
                Animated.timing(animation, {
                    toValue: isOpen ? 1 : 0,
                    duration: 200,
                    useNativeDriver: false
                }).start();
            } else {
                Animated.timing(animation, {
                    toValue: isOpen ? 0 : 1,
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

        return (
            <View>
                <TouchableWithoutFeedback onPress={toggleCollapse}>
                    <View style={[{
                        justifyContent: "space-between",
                        flexDirection: "row",
                        alignItems: "center",
                        flex:1
                    }, sx]}>
                        <Typography variant={textVarian ?? "h3"} color='black' sx={ {width: iconText? "60%" :"90%"}} >
                            {title}
                        </Typography>
                        <Box isRow sx={{ gap: 8}}>
                            {
                                iconText ? <Typography variant='h6' color='textNeutral'>{iconText}</Typography> : null
                            }
                            <Image
                                source={collapsed
                                    ? require("assets/icons/minus-icon.png")
                                    : require("assets/icons/add-icon.png")
                                }
                                style={{
                                    width: 24,
                                    height: 26,
                                    tintColor: Colors.primary
                                }} />
                        </Box>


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

export default CollapsibleViewPlusMines;