import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import ContentLoader, { Rect, Circle, Path } from "react-content-loader/native"
import Colors from 'constants/colors'

const ProductListSkeleton = () => {
  return (
    <ContentLoader
      // viewBox="0 0 820 450"
      viewBox="0 0 820 850"
      height={760}
      width={720}
      style={{ backgroundColor: Colors.white }}
    >
      <Rect x="30" y="20" rx="8" ry="8" width="400" height="160" />
      <Rect x="45" y="35" rx="0" ry="0" width="80" height="130" />
      <Rect x="150" y="40" rx="0" ry="0" width="200" height="22" />
      <Rect x="150" y="75" rx="0" ry="0" width="100" height="14" />
      <Rect x="150" y="100" rx="0" ry="0" width="250" height="22" />
      <Rect x="150" y="140" rx="0" ry="0" width="250" height="22" />

      <Rect x="30" y="220" rx="0" ry="0" width="250" height="22" />
      <Rect x="340" y="210" rx="0" ry="0" width="100" height="45" />

      <Rect x="30" y="300" rx="8" ry="8" width="400" height="300" />
      <Rect x="45" y="315" rx="0" ry="0" width="80" height="210" />
      <Rect x="150" y="320" rx="0" ry="0" width="200" height="22" />
      <Rect x="370" y="320" rx="0" ry="0" width="50" height="22" />
      <Rect x="150" y="355" rx="0" ry="0" width="100" height="14" />
      <Rect x="150" y="380" rx="0" ry="0" width="250" height="18" />
      <Rect x="150" y="410" rx="0" ry="0" width="250" height="18" />
      <Rect x="150" y="440" rx="0" ry="0" width="250" height="18" />
      <Rect x="150" y="470" rx="0" ry="0" width="250" height="18" />
      <Rect x="150" y="500" rx="0" ry="0" width="250" height="18" />
      <Rect x="40" y="540" rx="0" ry="0" width="150" height="40" />
      <Rect x="260" y="540" rx="0" ry="0" width="150" height="40" />

      <Rect x="30" y="630" rx="8" ry="8" width="400" height="300" />
      <Rect x="45" y="645" rx="0" ry="0" width="80" height="210" />
      <Rect x="150" y="650" rx="0" ry="0" width="200" height="22" />
      <Rect x="370" y="650" rx="0" ry="0" width="50" height="22" />
      <Rect x="150" y="685" rx="0" ry="0" width="100" height="14" />
      <Rect x="150" y="710" rx="0" ry="0" width="250" height="18" />
      <Rect x="150" y="740" rx="0" ry="0" width="250" height="18" />
      <Rect x="150" y="770" rx="0" ry="0" width="250" height="18" />
      <Rect x="150" y="800" rx="0" ry="0" width="250" height="18" />
      <Rect x="150" y="830" rx="0" ry="0" width="250" height="18" />
      <Rect x="40" y="870" rx="0" ry="0" width="150" height="40" />
      <Rect x="260" y="870" rx="0" ry="0" width="150" height="40" />
    
    </ContentLoader>
  )
}

export default ProductListSkeleton

const styles = StyleSheet.create({})