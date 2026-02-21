import { useNavigation } from 'expo-router';
import React, { useCallback, useReducer, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Button from '../components/Button';
import Header from '../components/Header';
import Input from '../components/Input';
import { COLORS, SIZES, icons } from '../constants';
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

// Forgot Password
const ForgotPassword = () => {
    const { colors, dark } = useTheme();
    const { navigate } = useNavigation<Nav>();
    const [formState, dispatchFormState] = useReducer(reducer, initialState);
    const [_isLoading, _setIsLoading] = useState(false);
    const [_error, _setError] = useState(null);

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

    return (
        <SafeAreaView style={[styles.area, { backgroundColor: colors.background }]}>
            <View style={[styles.container, { backgroundColor: colors.background }]}>
                <Header title="" />
                <ScrollView showsVerticalScrollIndicator={false}>
                    <View style={styles.titleWrap}>
                        <Text style={[styles.headerTitle, { color: dark ? COLORS.white : "#212121" }]}>Forgot Your Password? 🔑 </Text>
                        <Text style={[styles.headerSubtitle, { color: dark ? COLORS.grayscale400 : COLORS.grayscale700 }]}>We&apos;ve got you covered. Enter your registered email to reset your password.
                            We will send an OTP code to your email for the next steps.</Text>
                    </View>
                    <Text style={[styles.inputTitle, { color: dark ? COLORS.white : COLORS.greyscale900 }]}>Your Registered Email</Text>
                    <Input
                        id="email"
                        onInputChanged={inputChangedHandler}
                        errorText={formState.inputValidities['email']}
                        placeholder="Email"
                        placeholderTextColor={dark ? COLORS.grayTie : COLORS.grayscale700}
                        icon={icons.messageOutline}
                        keyboardType="email-address"
                    />
                </ScrollView>
                <View style={[styles.bottomContainer, {
                    backgroundColor: dark ? COLORS.dark1 : COLORS.white
                }]}>
                    <Button
                        title="Send OTP Code"
                        onPress={() => navigate("enterotpcode")}
                        style={styles.button}
                        textColor={COLORS.black3}
                    />
                </View>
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
});

export default ForgotPassword