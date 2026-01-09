import Box from 'components/box/box';
import IconImage from 'components/iconImage/iconImage';
import Colors from 'constants/colors';
import { useState } from 'react';
import { Alert, Modal, StyleSheet, Text, Pressable, View, TouchableOpacity } from 'react-native';

const ModalView = ({ modalVisible = false, setModalVisible, children }) => {
    return (
        <Modal
            animationType="slide"
            transparent={true}
            visible={modalVisible}
            onRequestClose={() => {

                setModalVisible();
            }}>
            {/* <TouchableOpacity style={styles.centeredView} > */}
                <View style={styles.centeredView}>
                    <Box sx={styles.modalView}>
                        <Box isRow justify='flex-end' items='flex-end' sx={{ width: "100%", marginBottom: -8 }}>
                            <TouchableOpacity onPress={setModalVisible}>
                                <IconImage width={24} height={24} src={require("assets/icons/cross-icon.png")} />
                            </TouchableOpacity>
                        </Box>
                        {children}
                    </Box>
                </View>
            {/* </TouchableOpacity> */}
        </Modal>
    )
}

export default ModalView

const styles = StyleSheet.create({
    centeredView: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        // borderColor: "#000",
        backgroundColor: "rgba(52, 52, 52, 0.6)",
        borderStyle: "solid",
        padding:16
    },
    modalView: {
        minWidth: 200,
        width: "100%",
        // margin: 12,
        padding: 12,
        backgroundColor: Colors.white,
        backfaceVisibility: 'visible',
        borderRadius: 8,
        alignItems: 'center',
        // position: "absolute",
        // shadowColor: '#000',
        // borderWidth: 1,
        borderStyle: "solid",
        
        // shadowOpacity: 1,
        shadowRadius: 4,
        // opacity: 1,
        // elevation: 5,
    },
    
    

})