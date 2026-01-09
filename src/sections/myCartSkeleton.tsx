import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import ContentLoader, { Rect, Circle, Path } from "react-content-loader/native"
import Colors from 'constants/colors'

const MyCartSkeleton = () => {
  return (
    <ContentLoader
    // viewBox="0 0 820 450"
    viewBox="0 0 820 850"
    height={760}
    width={720}
    style={{ backgroundColor: Colors.white }}
  >
    <Rect x="30" y="20" rx="0" ry="0" width="400" height="2" />
    <Rect x="330" y="35" rx="0" ry="0" width="80" height="130" />
    <Rect x="45" y="40" rx="0" ry="0" width="200" height="22" />
    <Rect x="45" y="75" rx="0" ry="0" width="100" height="14" />
    <Rect x="45" y="100" rx="0" ry="0" width="250" height="22" />
    <Rect x="45" y="140" rx="0" ry="0" width="250" height="22" />
    <Rect x="30" y="190" rx="0" ry="0" width="400" height="2" />
    <Rect x="30" y="205" rx="0" ry="0" width="80" height="20" />
    <Rect x="140" y="205" rx="0" ry="0" width="80" height="20" />
    <Rect x="250" y="205" rx="0" ry="0" width="80" height="20" />
    <Rect x="350" y="205" rx="0" ry="0" width="80" height="20" />
    <Rect x="30" y="240" rx="0" ry="0" width="400" height="2" />

    <Rect x="330" y="255" rx="0" ry="0" width="80" height="130" />
    <Rect x="45" y="260" rx="0" ry="0" width="200" height="22" />
    <Rect x="45" y="295" rx="0" ry="0" width="100" height="14" />
    <Rect x="45" y="320" rx="0" ry="0" width="250" height="22" />
    <Rect x="45" y="360" rx="0" ry="0" width="250" height="22" />
    <Rect x="30" y="410" rx="0" ry="0" width="400" height="2" />
    <Rect x="30" y="425" rx="0" ry="0" width="80" height="20" />
    <Rect x="140" y="425" rx="0" ry="0" width="80" height="20" />
    <Rect x="250" y="425" rx="0" ry="0" width="80" height="20" />
    <Rect x="350" y="425" rx="0" ry="0" width="80" height="20" />
    <Rect x="30" y="460" rx="0" ry="0" width="400" height="2" />

    <Rect x="30" y="490" rx="0" ry="0" width="110" height="45" />
    <Rect x="160" y="490" rx="0" ry="0" width="110" height="45" />
    <Rect x="290" y="490" rx="0" ry="0" width="145" height="45" />
    <Rect x="30" y="560" rx="0" ry="0" width="180" height="45" />
    <Rect x="230" y="560" rx="0" ry="0" width="210" height="45" />


    <Rect x="150" y="650" rx="0" ry="0" width="180" height="30" />
    <Rect x="30" y="710" rx="0" ry="0" width="230" height="22" />
    <Rect x="360" y="710" rx="0" ry="0" width="80" height="22" />
    <Rect x="30" y="750" rx="0" ry="0" width="170" height="22" />
    <Rect x="30" y="790" rx="0" ry="0" width="200" height="22" />
    <Rect x="30" y="830" rx="0" ry="0" width="170" height="22" />
  </ContentLoader>
  )
}

export default MyCartSkeleton

const styles = StyleSheet.create({})