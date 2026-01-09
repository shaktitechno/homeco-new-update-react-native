import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import ContentLoader, { Rect, Circle, Path } from "react-content-loader/native"
import Colors from 'constants/colors'



const ProductSkeleton = () => {
  return (
    <ContentLoader
      // viewBox="0 0 820 450"
      viewBox="0 0 820 850"
      height={760}
      width={720}
      style={{ backgroundColor: Colors.white }}
    >
      <Rect x="30" y="20" rx="8" ry="8" width="200" height="180" />
      <Rect x="45" y="220" rx="0" ry="0" width="170" height="18" />
      <Rect x="65" y="260" rx="0" ry="0" width="120" height="12" />
      <Rect x="30" y="300" rx="4" ry="4" width="200" height="40" />
      <Rect x="30" y="360" rx="4" ry="4" width="200" height="40" />

      <Rect x="250" y="20" rx="8" ry="8" width="200" height="180" />
      <Rect x="265" y="220" rx="0" ry="0" width="170" height="18" />
      <Rect x="285" y="260" rx="0" ry="0" width="120" height="12" />
      <Rect x="250" y="300" rx="4" ry="4" width="200" height="40" />
      <Rect x="250" y="360" rx="4" ry="4" width="200" height="40" />

      <Rect x="30" y="450" rx="8" ry="8" width="200" height="180" />
      <Rect x="45" y="650" rx="0" ry="0" width="170" height="18" />
      <Rect x="65" y="690" rx="0" ry="0" width="120" height="12" />
      <Rect x="30" y="730" rx="4" ry="4" width="200" height="40" />
      <Rect x="30" y="790" rx="4" ry="4" width="200" height="40" />

      <Rect x="250" y="450" rx="8" ry="8" width="200" height="180" />
      <Rect x="265" y="650" rx="0" ry="0" width="170" height="18" />
      <Rect x="285" y="690" rx="0" ry="0" width="120" height="12" />
      <Rect x="250" y="730" rx="4" ry="4" width="200" height="40" />
      <Rect x="250" y="790" rx="4" ry="4" width="200" height="40" />

      {/* <Rect x="250" y="20" rx="8" ry="8" width="200" height="200" />
      <Rect x="250" y="250" rx="0" ry="0" width="200" height="18" />
      <Rect x="250" y="275" rx="0" ry="0" width="120" height="20" />
      <Rect x="30" y="340" rx="8" ry="8" width="200" height="200" />
      <Rect x="30" y="570" rx="0" ry="0" width="200" height="18" />
      <Rect x="30" y="595" rx="0" ry="0" width="120" height="20" />
      <Rect x="250" y="340" rx="8" ry="8" width="200" height="200" />
      <Rect x="250" y="570" rx="0" ry="0" width="200" height="18" />
      <Rect x="250" y="595" rx="0" ry="0" width="120" height="20" /> */}
    </ContentLoader>
  )
}

export default ProductSkeleton

const styles = StyleSheet.create({})