import Header from '@/components/Header';
import Input from '@/components/Input';
import { COLORS, icons } from '@/constants';
import { useTheme } from '@/theme/ThemeProvider';
import { validateInput } from '@/utils/actions/formActions';
import { reducer } from '@/utils/reducers/formReducers';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import React, { useCallback, useEffect, useReducer, useState } from 'react';
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScrollView } from 'react-native-virtualized-view';

interface InputValues {
    email: string
    accountName: string,
}

interface InputValidities {
    email: boolean | undefined
    accountName: boolean | undefined
}

interface FormState {
    inputValues: InputValues
    inputValidities: InputValidities
    formIsValid: boolean
}

const initialState: FormState = {
    inputValues: {
        email: '',
        accountName: '',
    },
    inputValidities: {
        email: false,
        accountName: false
    },
    formIsValid: false,
}

const AddNewContact = () => {
    const navigation = useNavigation<NavigationProp<any>>();
    const [formState, dispatchFormState] = useReducer(reducer, initialState);
    const [error, _setError] = useState(null);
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

    useEffect(() => {
        if (error) {
            Alert.alert('An error occured', error)
        }
    }, [error]);


    return (
        <SafeAreaView style={[styles.area, { backgroundColor: colors.background }]}>
            <View style={[styles.container, { backgroundColor: colors.background }]}>
                <Header title="Add New Contact" />
                <ScrollView
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{ marginVertical: 32 }}
                >
                    <Text style={[styles.inputTitle, { color: dark ? COLORS.white : COLORS.greyscale900 }]}>Account Holder Name</Text>
                    <Input
                        onInputChanged={inputChangedHandler}
                        errorText={formState.inputValidities['accountName']}
                        autoCapitalize="none"
                        id="accountName"
                        placeholder="Account Name"
                        placeholderTextColor={dark ? COLORS.grayTie : COLORS.grayscale700}
                        icon={icons.lockOutline}
                        secureTextEntry={true}
                    />
                    <View style={{ marginVertical: 16 }}>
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
                    </View>
                </ScrollView>
            </View>
            {/* Bottom sticky actions */}
            <View style={[styles.bottomBar, {
                borderTopColor: dark ? COLORS.grayscale700 : '#EEE'
            }]}>
                <TouchableOpacity style={[styles.bottomBtn, styles.outlineBtn]} onPress={() => navigation.navigate("(tabs)")}>
                    <Text style={[styles.outlineText, {
                        color: dark ? COLORS.white : COLORS.greyscale900
                    }]}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.bottomBtn, styles.primaryBtn]} onPress={() => navigation.navigate("searchcontacttoadd")}>
                    <Text style={styles.primaryText}>Search Contact</Text>
                </TouchableOpacity>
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
    inputTitle: {
        fontSize: 18,
        fontFamily: "semiBold",
        color: COLORS.greyscale900,
        marginBottom: 6
    },
    bottomBar: {
        position: "absolute",
        bottom: 16,
        flexDirection: 'row',
        padding: 16,
        gap: 12,
        borderTopWidth: StyleSheet.hairlineWidth,
        borderTopColor: '#EEE'
    },
    bottomBtn: {
        flex: 1,
        height: 56,
        borderRadius: 28,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1.5,
        borderColor: COLORS.primary
    },
    outlineBtn: {
        backgroundColor: "transparent"
    },
    primaryBtn: {
        backgroundColor: '#A7EA6A'
    },
    outlineText: {
        fontSize: 16,
        fontFamily: 'semiBold',
        color: COLORS.greyscale900
    },
    primaryText: {
        fontSize: 16,
        fontFamily: 'semiBold',
        color: COLORS.greyscale900
    },
})

export default AddNewContact