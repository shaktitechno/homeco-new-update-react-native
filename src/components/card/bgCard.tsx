import { StyleSheet, Text, View, ViewStyle } from 'react-native'
import { FC, ReactNode } from 'react'
import Colors from '../../constants/colors'


const BgCard: FC<{ children: ReactNode, sx?: ViewStyle }> = ({ children, sx }) => {
  return (
    <View style={[{
      borderRadius: 12,
      padding: 16,
      backgroundColor: Colors.white,
      shadowColor: Colors.black,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 1,
      elevation: 2,
    }, sx]} >
      {children}
    </View >
  )
}

export default BgCard