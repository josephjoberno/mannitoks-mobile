import Button from '@/components/Button';
import { COLORS, SIZES } from '@/constants';
import { useTheme } from '@/theme/ThemeProvider';
import { validateInput } from '@/utils/actions/formActions';
import { reducer } from '@/utils/reducers/formReducers';
import { Feather } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import React, { useCallback, useReducer } from 'react';
import { StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Input from '../components/Input';

type Props = {
    /** Progress value between 0 and 1 for the step indicator */
    progress?: number;
};

interface InputValues {
    fullName: string
}

interface InputValidities {
    fullName: boolean | undefined
}

interface FormState {
    inputValues: InputValues
    inputValidities: InputValidities
    formIsValid: boolean
}

const initialState: FormState = {
    inputValues: {
        fullName: '',
    },
    inputValidities: {
        fullName: false,
    },
    formIsValid: false,
}

const SignupFullname: React.FC<Props> = ({ progress = 0.375 }) => {
    const nav = useNavigation<any>();
    const [formState, dispatchFormState] = useReducer(reducer, initialState);
    const { colors, dark } = useTheme();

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
        <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
            <StatusBar barStyle="dark-content" />
            {/* Top bar */}
            <View style={styles.topBar}>
                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => (nav.canGoBack() ? nav.goBack() : null)}
                    activeOpacity={0.7}>
                    <Feather name="arrow-left" size={22} color={dark ? COLORS.white : COLORS.greyscale900} />
                </TouchableOpacity>
                <View style={[styles.progressTrack, {
                    backgroundColor: dark ? COLORS.dark3 : "#E5E7EB"
                }]}>
                    <View style={[styles.progressFill, { width: `${progress * 100}%` }]} />
                </View>
                {/* Spacer to balance the back button */}
                <View style={{ width: 22 }} />
            </View>
            {/* Title */}
            <View style={styles.header}>
                <Text style={[styles.title, {
                    color: dark ? COLORS.white : "#0A0A0A",
                }]}>What is your name? 👤</Text>
            </View>
            <Text style={[styles.subtitle, {
                color: dark ? COLORS.grayscale400 : COLORS.grayscale700,
            }]}>
                Enter your full legal name according to the identity card.
            </Text>
            <View style={styles.viewContainer}>
                <Text style={[styles.inputTitle, { color: dark ? COLORS.white : COLORS.greyscale900 }]}>Full Name</Text>
                <Input
                    id="fullName"
                    onInputChanged={inputChangedHandler}
                    errorText={formState.inputValidities['fullName']}
                    placeholder="Full Name"
                    placeholderTextColor={dark ? COLORS.grayTie : COLORS.grayscale700}
                />
            </View>
            <View style={styles.bottomContainer}>
                <Button
                    title="Continue"
                    onPress={() => nav.navigate("signupselectcountry")}
                    style={styles.button}
                    textColor={COLORS.black3}
                />
            </View>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    safe: {
        flex: 1,
        backgroundColor: "#FFFFFF",
    },
    topBar: {
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 16,
        paddingTop: 6,
    },
    backButton: {
        height: 36,
        width: 36,
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 18,
    },
    progressTrack: {
        flex: 1,
        height: 8,
        marginHorizontal: 12,
        borderRadius: 8,
        backgroundColor: "#E5E7EB",
        overflow: "hidden",
    },
    progressFill: {
        height: "100%",
        backgroundColor: "#8BE37A", // soft green
        borderRadius: 8,
    },
    header: {
        flexDirection: "row",
        alignItems: "flex-start",
        paddingHorizontal: 20,
        marginTop: 18,
    },
    title: {
        flex: 1,
        fontSize: 28,
        lineHeight: 34,
        fontFamily: "bold",
        color: "#0A0A0A",
    },
    cardEmoji: {
        fontSize: 20,
        marginLeft: 8,
        marginTop: 6,
    },
    subtitle: {
        color: COLORS.grayscale700,
        fontSize: 15,
        marginTop: 10,
        paddingHorizontal: 20,
        fontFamily: "regular"
    },
    inputTitle: {
        fontSize: 18,
        fontFamily: "semiBold",
        color: COLORS.greyscale900,
        marginBottom: 6
    },
    viewContainer: {
        marginHorizontal: 16,
        marginVertical: 32
    },
    bottomContainer: {
        position: "absolute",
        bottom: 0,
        left: 0,
        paddingVertical: 16
    },
    button: {
        width: SIZES.width - 32,
        backgroundColor: COLORS.primary,
        marginHorizontal: 16,
        marginVertical: 16
    }
})

export default SignupFullname