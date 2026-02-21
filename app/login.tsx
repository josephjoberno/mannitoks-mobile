// eslint-disable-next-line import/no-named-as-default
import Checkbox from 'expo-checkbox';
import { useNavigation } from 'expo-router';
import React, { useCallback, useEffect, useReducer, useState } from 'react';
import { ActivityIndicator, Alert, Image, Modal, ScrollView, StyleSheet, Text, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Button from '../components/Button';
import Header from '../components/Header';
import Input from '../components/Input';
import { COLORS, SIZES, icons, illustrations } from '../constants';
import { useTheme } from '../theme/ThemeProvider';
import { validateInput } from '../utils/actions/formActions';
import { reducer } from '../utils/reducers/formReducers';

interface InputValues {
    email: string
    password: string
}

interface InputValidities {
    email: boolean | undefined
    password: boolean | undefined
}

interface FormState {
    inputValues: InputValues
    inputValidities: InputValidities
    formIsValid: boolean
}

const initialState: FormState = {
    inputValues: {
        email: '',
        password: '',
    },
    inputValidities: {
        email: false,
        password: false,
    },
    formIsValid: false,
}

type Nav = {
    navigate: (value: string) => void
}

const Login = () => {
    const { navigate } = useNavigation<Nav>();
    const [formState, dispatchFormState] = useReducer(reducer, initialState);
    const [_isLoading, _setIsLoading] = useState(false);
    const [error, _setError] = useState(null);
    const [isChecked, setChecked] = useState(false);
    const { colors, dark } = useTheme();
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

    useEffect(() => {
        if (error) {
            Alert.alert('An error occured', error)
        }
    }, [error]);

    // Implementing apple authentication
    const _appleAuthHandler = () => {
        console.log("Apple Authentication")
    };

    // Implementing facebook authentication
    const _facebookAuthHandler = () => {
        console.log("Facebook Authentication")
    };

    // Implementing google authentication
    const _googleAuthHandler = () => {
        console.log("Google Authentication")
    };

    // Implementing x authentication
    const _xAuthHandler = () => {
        console.log("X Authentication")
    };

    // When modalVisible flips to true, wait 1s then navigate
    useEffect(() => {
        let timer: ReturnType<typeof setTimeout>;

        if (modalVisible) {
            timer = setTimeout(() => {
                setModalVisible(false);
                navigate('(tabs)');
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
                                source={illustrations.user}
                                resizeMode='contain'
                                style={styles.modalIllustration}
                            />
                            <Text style={[styles.modalTitle, {
                                color: dark ? COLORS.white : COLORS.black3,
                            }]}>Sign in Successful!</Text>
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
                    {/* Title */}
                    <View style={styles.titleWrap}>
                        <Text style={[styles.headerTitle, { color: dark ? COLORS.white : "#212121" }]}>Welcome Back! 👋</Text>
                        <Text style={[styles.headerSubtitle, { color: dark ? COLORS.grayscale400 : COLORS.grayscale700 }]}>Sign in for Exclusive Rewards.</Text>
                    </View>
                    <Text style={[styles.inputTitle, { color: dark ? COLORS.white : COLORS.greyscale900 }]}>Email</Text>
                    <Input
                        id="email"
                        onInputChanged={inputChangedHandler}
                        errorText={formState.inputValidities['email']}
                        placeholder="Email"
                        placeholderTextColor={dark ? COLORS.grayTie : COLORS.grayscale700}
                        icon={icons.messageOutline}
                        keyboardType="email-address"
                    />
                    <Text style={[styles.inputTitle, { color: dark ? COLORS.white : COLORS.greyscale900 }]}>Password</Text>
                    <Input
                        onInputChanged={inputChangedHandler}
                        errorText={formState.inputValidities['password']}
                        autoCapitalize="none"
                        id="password"
                        placeholder="Password"
                        placeholderTextColor={dark ? COLORS.grayTie : COLORS.grayscale700}
                        icon={icons.lockOutline}
                        secureTextEntry={true}
                    />

                    <View style={styles.checkBoxContainer}>
                        <View style={styles.leftRow}>
                            <Checkbox
                                style={styles.checkbox}
                                value={isChecked}
                                color={COLORS.primary}
                                onValueChange={setChecked}
                            />
                            <View style={styles.privacyContainer}>
                                <Text style={[styles.privacy, { color: dark ? COLORS.white : COLORS.black }]}>
                                    Remember me
                                </Text>
                            </View>
                        </View>

                        <TouchableOpacity onPress={() => navigate('forgotpassword')}>
                            <Text style={[styles.forgotLink, { color: dark ? COLORS.white : COLORS.green2 }]}>
                                Forgot Password?
                            </Text>
                        </TouchableOpacity>
                    </View>

                    <View style={styles.orContainer}>
                        <View style={[styles.line, { backgroundColor: dark ? COLORS.gray2 : COLORS.greyscale300 }]} />
                        <View style={[styles.line, { backgroundColor: dark ? COLORS.gray2 : COLORS.greyscale300 }]} />
                    </View>

                    <View style={styles.viewContainer}>
                        <Text style={[styles.bottomLeft, {
                            color: dark ? COLORS.white : COLORS.black
                        }]}>Don&apos;t have an account ?</Text>
                        <TouchableOpacity
                            onPress={() => navigate("signup")}>
                            <Text style={[styles.bottomRight, {
                                color: dark ? COLORS.white : COLORS.green2
                            }]}>{"  "}Sign Up</Text>
                        </TouchableOpacity>
                    </View>

                </ScrollView>
                <View style={[styles.bottomContainer, { backgroundColor: dark ? COLORS.dark1 : COLORS.white }]}>
                    <Button
                        title="Sign in"
                        onPress={() => setModalVisible(true)}
                        style={styles.button}
                        textColor={COLORS.black3}
                    />
                </View>
                {renderModal()}
            </View>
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
    logo: {
        width: 100,
        height: 100,
        tintColor: COLORS.primary
    },
    logoContainer: {
        alignItems: "center",
        justifyContent: "center",
        marginVertical: 32
    },
    center: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
    },
    headerTitle: {
        fontSize: 32,
        fontFamily: "bold",
        color: "#212121",
        marginBottom: 6
    },
    headerSubtitle: {
        fontSize: 18,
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
    checkBoxContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginVertical: 18,
    },
    checkbox: {
        marginRight: 8,
        height: 16,
        width: 16,
        borderRadius: 4,
        borderColor: COLORS.primary,
        borderWidth: 2,
    },
    privacy: {
        fontSize: 14,
        fontFamily: "regular",
        color: COLORS.black,
    },
    leftRow: {
        flexDirection: 'row',
        alignItems: 'center',
        // optional: gap for spacing (RN 0.71+)
        // gap: 8,
    },
    socialTitle: {
        fontSize: 19.25,
        fontFamily: "medium",
        color: COLORS.black,
        textAlign: "center",
        marginVertical: 26
    },
    socialBtnContainer: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
    },
    viewLogin: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        marginVertical: 12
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
    bottomLeft: {
        fontSize: 14,
        fontFamily: "regular",
        color: "black"
    },
    bottomRight: {
        fontSize: 16,
        fontFamily: "bold",
        color: COLORS.green2
    },
    button: {
        marginVertical: 6,
        width: SIZES.width - 32,
        borderRadius: 30,
        backgroundColor: COLORS.primary
    },
    privacyContainer: {
        // REMOVE flex: 1 and flexWrap
        alignItems: 'center',
        flexDirection: 'row',
    },
    orContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: 12,
    },
    line: {
        flex: 1,
        height: 0.4,
        backgroundColor: COLORS.grayscale200,
    },
    orText: {
        marginHorizontal: 10,
        fontSize: 18,
        fontFamily: 'medium',
        color: COLORS.black,
        textAlign: 'center',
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
    forgotLink: {
        fontSize: 14,
        fontFamily: 'bold',
    },
    viewContainer: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        marginVertical: 18,
    }
})

export default Login