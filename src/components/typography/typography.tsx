import { StyleSheet, Text, TextStyle, View } from 'react-native'
import { FC, ReactNode } from 'react'
import Font, { IFont, } from '../../constants/font';
import Colors, { IColor } from '../../constants/colors';


export type TVariant = "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "span";
export type TFont = keyof IFont
type TColore = keyof IColor



interface ITypography {
    // children: ReactNode,
    // text: string,
    placeholder?: string,
    value?: string,
    isRequired?: boolean,
    variant?: TVariant,
    font?: TFont,
    color?: TColore,
    sx?: TextStyle,
    align?: "left" | "right" | "center" | "auto" | "justify" | undefined
}

interface tWithText extends ITypography {
    text: string;
    children?: ReactNode
}
interface tWithChild extends ITypography {
    text?: string
    children: ReactNode,
}

type IMTypography = tWithChild | tWithText | (tWithText & tWithText)

const Typography: FC<IMTypography> = ({
    children,
    text,
    variant = "h3",
    font = "medium",
    color = "textSecondary",
    align = "left",
    sx = {}
}) => {
    return (
        <Text allowFontScaling={false} style={[{
            fontFamily: Font[font],
            color: Colors[color],
            textAlign: align,
        }, styles[variant], sx]}>
            {text ?? null}
            {children ?? null}
        </Text>
    )
}

export default Typography

const styles = StyleSheet.create({
    h1: {
        fontSize: 22,
    },
    h2: {
        fontSize: 20,
        fontWeight: 500,
        lineHeight: 20,
    },
    h3: {
        fontSize: 18,
    },
    h4: {
        fontSize: 16,
    },
    h5: {
        fontSize: 14,
    },
    h6: {
        fontSize: 13,
    },
    span: {
        fontSize: 12,
    },
})