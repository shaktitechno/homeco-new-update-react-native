import { StyleSheet, Text, View } from 'react-native'
import React, { FC, ReactNode } from 'react'
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const HomeLayout: FC<{ children: ReactNode }> = ({ children }) => {
  const insets = useSafeAreaInsets();
  return (
    <View
      style={{
        // Paddings to handle safe area
        paddingTop: insets.top,
        paddingBottom: insets.bottom,
        paddingLeft: insets.left,
        paddingRight: insets.right,
      }}
    >
      {children}
    </View>
  )
}

export default HomeLayout

const styles = StyleSheet.create({})