export type IColor = {
    primary: string;
    secondary: string;
    textSecondary: string;
    textPrimary: string;
    textTertiary: string;
    inputBorderPrimary: string;
    btnPrimary: string;
    white: string
    bgSecondry: string
    black: string
    bgSuccess: string
    textSuccess: string
    textNeutral: string
    textError: string
    neutral: string
    bgNeutral: string
};

const Colors: IColor = {
    primary: '#E74521',
    secondary: '#161629',
    textPrimary: "#E74521",
    btnPrimary: "#E74521",
    textSecondary: '#3B3A39',
    textNeutral: 'rgba(0, 0, 0, 0.44)',
    textTertiary: '#ffffff',
    textError: "#ED1616",
    inputBorderPrimary: "#D9D9D9",
    white: "#ffffff",
    black: "#000000",
    neutral: "#D9D9D9",
    bgSecondry: "#F4F4F4",
    bgSuccess: "#D7F3E4",
    textSuccess: "#235F43",
    bgNeutral: "#F3F3F3",
};

export default Colors;