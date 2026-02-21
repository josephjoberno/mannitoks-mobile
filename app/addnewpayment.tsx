import { NavigationProp } from '@react-navigation/native';
import { useNavigation } from 'expo-router';
import React, { useCallback, useEffect, useReducer, useState } from 'react';
import { Alert, Image, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Button from '../components/Button';
import Header from '../components/Header';
import Input from '../components/Input';
import { COLORS, illustrations, SIZES } from '../constants';
import { commonStyles } from '../styles/CommonStyles';
import { useTheme } from '../theme/ThemeProvider';
import { validateInput } from '../utils/actions/formActions';
import { reducer } from '../utils/reducers/formReducers';

const initialState = {
    inputValues: {
        creditCardHolderName: '',
        creditCardNumber: '',
        creditCardExpiryDate: '',
        cvv: ''
    },
    inputValidities: {
        creditCardHolderName: false,
        creditCardNumber: false,
        creditCardExpiryDate: false,
        cvv: false
    },
    formIsValid: false,
};

// Add New Payment Screen
const AddNewPayment = () => {
    const navigation = useNavigation<NavigationProp<any>>();
    const [error, _setError] = useState(null);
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
        }, [dispatchFormState]);

    useEffect(() => {
        if (error) {
            Alert.alert('An error occured', error)
        }
    }, [error]);

    const renderPaymentForm = () => {
        return (
            <View>
                <Image source={illustrations.mocard} resizeMode='contain' style={styles.mocard} />
                <View style={{ marginTop: 12 }}>
                    <Text style={[commonStyles.inputHeader, {
                        color: dark ? COLORS.white : COLORS.black
                    }]}>Card Holder Name</Text>
                    <Input
                        id="creditCardHolderName"
                        onInputChanged={inputChangedHandler}
                        errorText={formState.inputValidities['creditCardHolderName']}
                        placeholder="Vishal Khadok"
                        placeholderTextColor={dark ? COLORS.grayTie : COLORS.black}
                    />
                </View>
                <View style={{ marginTop: 12 }}>
                    <Text style={[commonStyles.inputHeader, {
                        color: dark ? COLORS.white : COLORS.black
                    }]}>Card Number</Text>
                    <Input
                        id="creditCardNumber"
                        onInputChanged={inputChangedHandler}
                        errorText={formState.inputValidities['creditCardNumber']}
                        placeholder="2143"
                        placeholderTextColor={dark ? COLORS.grayTie : COLORS.black}
                    />
                </View>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 12 }}>
                    <View style={{ width: (SIZES.width - 32) / 2 - 10 }}>
                        <Text style={[commonStyles.inputHeader, {
                            color: dark ? COLORS.white : COLORS.black
                        }]}>Expire Date</Text>
                        <Input
                            id="creditCardExpiryDate"
                            onInputChanged={inputChangedHandler}
                            errorText={formState.inputValidities['creditCardExpiryDate']}
                            placeholder="mm/yyyy"
                            placeholderTextColor={dark ? COLORS.grayTie : COLORS.black}
                        />
                    </View>
                    <View style={{ width: (SIZES.width - 32) / 2 - 10 }}>
                        <Text style={[commonStyles.inputHeader, {
                            color: dark ? COLORS.white : COLORS.black
                        }]}>CVV</Text>
                        <Input
                            id="cvv"
                            onInputChanged={inputChangedHandler}
                            errorText={formState.inputValidities['cvv']}
                            placeholder="..."
                            placeholderTextColor={dark ? COLORS.grayTie : COLORS.black}
                        />
                    </View>
                </View>
                {/* <View style={{ marginTop: 12 }}>
                    <Text style={[commonStyles.inputHeader, {
                        color: dark ? COLORS.white : COLORS.black
                    }]}>Supported Payments:</Text>
                    <View style={styles.viewContainer}>
                        <Image
                            source={images.pMastercard}
                            resizeMode='contain'
                            style={styles.icon1}
                        />
                        <Image
                            source={dark ? images.pVisaLight : images.pVisa}
                            resizeMode='contain'
                            style={styles.icon2}
                        />
                        <Image
                            source={dark ? images.pAmazonLight : images.pAmazon}
                            resizeMode='contain'
                            style={styles.icon3}
                        />
                        <Image
                            source={images.pExpress}
                            resizeMode='contain'
                            style={styles.icon4}
                        />
                        <Image
                            source={images.pJcb}
                            resizeMode='contain'
                            style={styles.icon5}
                        />
                    </View>
                </View> */}
            </View>
        )
    };

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
            <View style={{ flex: 1, margin: 16 }}>
                <Header title="Add New Payment" />
                {renderPaymentForm()}
                <View style={styles.contentContainer}>
                    <Button
                        title="Save"
                        onPress={() => navigation.goBack()}
                        style={styles.addBtn}
                        textColor={COLORS.greyscale900}
                    />
                </View>
            </View>
        </SafeAreaView>
    )
};

const styles = StyleSheet.create({
    contentContainer: {
        position: 'absolute',
        bottom: 0,
        width: SIZES.width - 32
    },
    card: {
        width: SIZES.width - 32,
        borderRadius: 16,
        marginVertical: 6
    },
    addBtn: {
        borderRadius: 32,
        backgroundColor: COLORS.primary
    },
    viewContainer: {
        flexDirection: "row",
        alignItems: "center",
        marginTop: 12
    },
    icon1: {
        width: 46,
        height: 28
    },
    icon2: {
        width: 58,
        height: 18,
        marginHorizontal: 6
    },
    icon3: {
        width: 74,
        height: 22,
        marginHorizontal: 6
    },
    icon4: {
        height: 36,
        width: 36,
        marginHorizontal: 6
    },
    icon5: {
        width: 43,
        height: 33,
        marginHorizontal: 4
    },
    mocard: {
        width: SIZES.width - 32,
        height: 242,
        marginTop: 12
    }
});

export default AddNewPayment