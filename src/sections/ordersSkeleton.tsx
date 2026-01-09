import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import ContentLoader, { Rect, Circle, Path } from "react-content-loader/native"
import Colors from 'constants/colors'

const OrdersSkeleton = () => {
  return (
    <ContentLoader
    // viewBox="0 0 820 450"
    viewBox="0 0 820 850"
    height={760}
    width={720}
    style={{ backgroundColor: Colors.white }}
  >
    <Rect x="30" y="20" rx="8" ry="8" width="400" height="210" />
    <Rect x="310" y="40" rx="0" ry="0" width="100" height="18" />
    <Rect x="45" y="40" rx="0" ry="0" width="170" height="18" />
    <Rect x="45" y="80" rx="0" ry="0" width="200" height="18" />
    <Rect x="45" y="120" rx="0" ry="0" width="240" height="18" />
    <Rect x="45" y="160" rx="4" ry="4" width="150" height="50" />

    <Rect x="30" y="260" rx="8" ry="8" width="400" height="210" />
    <Rect x="310" y="280" rx="0" ry="0" width="100" height="18" />
    <Rect x="45" y="280" rx="0" ry="0" width="170" height="18" />
    <Rect x="45" y="320" rx="0" ry="0" width="200" height="18" />
    <Rect x="45" y="360" rx="0" ry="0" width="240" height="18" />
    <Rect x="45" y="400" rx="4" ry="4" width="150" height="50" />

    <Rect x="30" y="500" rx="8" ry="8" width="400" height="210" />
    <Rect x="310" y="520" rx="0" ry="0" width="100" height="18" />
    <Rect x="45" y="520" rx="0" ry="0" width="170" height="18" />
    <Rect x="45" y="560" rx="0" ry="0" width="200" height="18" />
    <Rect x="45" y="600" rx="0" ry="0" width="240" height="18" />
    <Rect x="45" y="640" rx="4" ry="4" width="150" height="50" />

    <Rect x="30" y="740" rx="8" ry="8" width="400" height="210" />
    <Rect x="310" y="760" rx="0" ry="0" width="100" height="18" />
    <Rect x="45" y="760" rx="0" ry="0" width="170" height="18" />
    <Rect x="45" y="800" rx="0" ry="0" width="200" height="18" />
    <Rect x="45" y="840" rx="0" ry="0" width="240" height="18" />
    <Rect x="45" y="880" rx="4" ry="4" width="150" height="50" />
  </ContentLoader>
  )
}

export default OrdersSkeleton

const styles = StyleSheet.create({})