import { useNavigation } from 'expo-router';
import React, { useCallback, useEffect, useReducer, useState } from 'react';
import { ActivityIndicator, Image, Modal, ScrollView, StyleSheet, Text, TouchableWithoutFeedback, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Button from '../components/Button';
import Header from '../components/Header';
import Input from '../components/Input';
import { COLORS, SIZES, icons, illustrations } from '../constants';
import { useTheme } from '../theme/ThemeProvider';
import { validateInput } from '../utils/actions/formActions';
import { reducer } from '../utils/reducers/formReducers';

interface InputValues {
    newPassword: string
    confirmNewPassword: string
}

interface InputValidities {
    newPassword: boolean | undefined
    confirmNewPassword: boolean | undefined
}

interface FormState {
    inputValues: InputValues
    inputValidities: InputValidities
    formIsValid: boolean
}

const initialState: FormState = {
    inputValues: {
        newPassword: '',
        confirmNewPassword: '',
    },
    inputValidities: {
        newPassword: false,
        confirmNewPassword: false,
    },
    formIsValid: false,
}

type Nav = {
    navigate: (value: string) => void
}

// Create New Password
const CreateNewPassword = () => {
    const { colors, dark } = useTheme();
    const { navigate } = useNavigation<Nav>();
    const [formState, dispatchFormState] = useReducer(reducer, initialState);
    const [_isLoading, _setIsLoading] = useState(false);
    const [_error, _setError] = useState(null);
    const [modalVisible, setModalVisible] = useState(false);


    const inputChangedHandler = useCallback(
        (inputId: string, inputValue: string) => {
            const result = validateInput(inputId, inputValue)
            dispatchFormState({
                inputId,
                validationResult: result,
                inputValue,
            })
        },
        [dispatchFormState]);

    // When modalVisible flips to true, wait 1s then navigate
    useEffect(() => {
        let timer: ReturnType<typeof setTimeout>;

        if (modalVisible) {
            timer = setTimeout(() => {
                setModalVisible(false);
                navigate('login');
            }, 1000);
        }
        return () => clearTimeout(timer);
    }, [modalVisible, navigate]);


    // Render modal
    const renderModal = () => {
        return (
            <Modal
                animationType="slide"
                transparent={true}
                visible={modalVisible}>
                <TouchableWithoutFeedback
                    onPress={() => setModalVisible(false)}>
                    <View style={[styles.modalContainer]}>
                        <View style={[styles.modalSubContainer, {
                            backgroundColor: dark ? COLORS.dark2 : COLORS.secondaryWhite
                        }]}>
                            <Image
                                source={illustrations.lock}
                                resizeMode='contain'
                                style={styles.modalIllustration}
                            />
                            <Text style={[styles.modalTitle, {
                                color: dark ? COLORS.white : COLORS.greyscale900
                            }]}>Reset Password Successful!</Text>
                            <Text style={[styles.modalSubtitle, {
                                color: dark ? COLORS.grayTie : COLORS.greyscale900,
                                marginTop: 24
                            }]}>Please wait...</Text>
                            <Text style={[styles.modalSubtitle, {
                                color: dark ? COLORS.grayTie : COLORS.greyscale900,
                                marginVertical: 8
                            }]}>You will be directed to the homepage.</Text>
                            <View style={{ marginTop: 16 }}>
                                <ActivityIndicator size="large" color={COLORS.primary} />
                            </View>
                        </View>
                    </View>
                </TouchableWithoutFeedback>
            </Modal>
        )
    }

    return (
        <SafeAreaView style={[styles.area, { backgroundColor: colors.background }]}>
            <View style={[styles.container, { backgroundColor: colors.background }]}>
                <Header title="" />
                <ScrollView showsVerticalScrollIndicator={false}>
                    <View style={styles.titleWrap}>
                        <Text style={[styles.headerTitle, { color: dark ? COLORS.white : "#212121" }]}>Secure Your Account 🔒 </Text>
                        <Text style={[styles.headerSubtitle, { color: dark ? COLORS.grayscale400 : COLORS.grayscale700 }]}>Almost there! Create a new password for your Loyalify account to keep it secure. Remember to choose a strong and unique password.</Text>
                    </View>
                    <Text style={[styles.inputTitle, { color: dark ? COLORS.white : COLORS.greyscale900 }]}>New Password</Text>
                    <Input
                        onInputChanged={inputChangedHandler}
                        errorText={formState.inputValidities['newPassword']}
                        autoCapitalize="none"
                        id="newPassword"
                        placeholder="New Password"
                        placeholderTextColor={dark ? COLORS.grayTie : COLORS.grayscale700}
                        icon={icons.lockOutline}
                        secureTextEntry={true}
                    />
                    <View style={{ marginVertical: 12 }}>
                        <Text style={[styles.inputTitle, { color: dark ? COLORS.white : COLORS.greyscale900 }]}>Confirm New Password</Text>
                        <Input
                            onInputChanged={inputChangedHandler}
                            errorText={formState.inputValidities['confirmNewPassword']}
                            autoCapitalize="none"
                            id="confirmNewPassword"
                            placeholder="Confirm New Password"
                            placeholderTextColor={dark ? COLORS.grayTie : COLORS.black}
                            icon={icons.lockOutline}
                            secureTextEntry={true}
                        />
                    </View>
                </ScrollView>
                <View style={[styles.bottomContainer, { backgroundColor: dark ? COLORS.dark1 : COLORS.white }]}>
                    <Button
                        title="Continue"
                        onPress={() => setModalVisible(true)}
                        style={styles.button}
                        textColor={COLORS.black3}
                    />
                </View>
            </View>
            {renderModal()}
        </SafeAreaView>
    )
};

const styles = StyleSheet.create({
    area: {
        flex: 1,
        backgroundColor: COLORS.white
    },
    container: {
        flex: 1,
        padding: 16,
        backgroundColor: COLORS.white
    },
    headerTitle: {
        fontSize: 30,
        fontFamily: "bold",
        color: "#212121",
        marginBottom: 6
    },
    headerSubtitle: {
        fontSize: 16,
        fontFamily: "regular",
        color: COLORS.grayscale700
    },
    titleWrap: {
        marginVertical: 22
    },
    inputTitle: {
        fontSize: 18,
        fontFamily: "semiBold",
        color: COLORS.greyscale900,
        marginBottom: 6
    },
    button: {
        marginVertical: 6,
        width: SIZES.width - 32,
        borderRadius: 30,
        backgroundColor: COLORS.primary
    },
    bottomContainer: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        position: "absolute",
        bottom: 0,
        right: 0,
        left: 0,
        backgroundColor: COLORS.white,
        height: 100,
    },
    modalTitle: {
        fontSize: 24,
        fontFamily: "bold",
        color: COLORS.black3,
        textAlign: "center",
        marginVertical: 12
    },
    modalSubtitle: {
        fontSize: 16,
        fontFamily: "regular",
        color: COLORS.black2,
        textAlign: "center",
    },
    modalContainer: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "rgba(0,0,0,0.6)"
    },
    modalSubContainer: {
        height: 494,
        width: SIZES.width * 0.9,
        backgroundColor: COLORS.white,
        borderRadius: 12,
        alignItems: "center",
        justifyContent: "center",
        padding: 16
    },
    modalIllustration: {
        height: 180,
        width: 180,
        marginVertical: 22
    },
});

export default CreateNewPassword