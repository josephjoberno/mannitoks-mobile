import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScrollView } from 'react-native-virtualized-view';
import Header from '../components/Header';
import { COLORS } from '../constants';
import { useTheme } from '../theme/ThemeProvider';

// Settings Terms Of Service
const SettingsTermsOfService = () => {
    const { colors, dark } = useTheme();

    const Section = ({ index, title, body }: { index: number; title: string; body: string }) => (
        <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: dark ? COLORS.white : COLORS.greyscale900 }]}>
                <Text style={styles.sectionNumber}>{`${index}. `}</Text>
                {title}
            </Text>
            <Text style={[styles.paragraph, { color: dark ? COLORS.grayscale400 : '#5A5A5A' }]}>{body}</Text>
        </View>
    );

    return (
        <SafeAreaView style={[styles.area, { backgroundColor: colors.background }]}>
            <View style={[styles.container, { backgroundColor: colors.background }]}>
                <StatusBar hidden />
                <Header title="Terms of Service" />
                <ScrollView
                    style={styles.scroll}
                    contentContainerStyle={{ paddingBottom: 32 }}
                    showsVerticalScrollIndicator={false}>
                    <Text style={styles.leadTitle}>
                        <Text
                            style={[
                                styles.bold,
                                {
                                    color: dark ? COLORS.white : COLORS.greyscale900,
                                },
                            ]}
                        >
                            Effective Date: December 20, 2026{'\n'}
                        </Text>
                    </Text>
                    <Text style={[styles.paragraph, { color: dark ? COLORS.grayscale400 : '#5A5A5A' }]}>
                        Welcome to Mannitoks! By using our money transfer services, you agree to the following Terms of
                        Service:
                    </Text>

                    <Section
                        index={1}
                        title="User Eligibility"
                        body="You must be the age of majority in your jurisdiction (typically 18+) and legally capable of entering a binding contract. Where permitted, users under the age of majority must have verifiable consent from a parent or legal guardian."
                    />
                    <Section
                        index={2}
                        title="Account Creation & KYC"
                        body="You agree to provide accurate information and complete identity verification (KYC) when requested. Do not share your login credentials, one-time codes, or recovery details with anyone."
                    />
                    <Section
                        index={3}
                        title="Transfers & Wallet"
                        body="You can send and receive money to and from Mannitoks users, bank accounts, and supported wallets where available. Transfer speed depends on corridors, recipient banks, and compliance checks."
                    />
                    <Section
                        index={4}
                        title="Fees & Exchange Rates"
                        body="Applicable fees and exchange rates are shown before you confirm a transaction. By confirming, you accept the displayed charges and rate. Some receiving institutions may charge additional fees."
                    />
                    <Section
                        index={5}
                        title="Limits & Holds"
                        body="Transaction and balance limits may apply based on verification level, risk, and local regulations. We may place holds, delay, or reverse transactions to comply with law or prevent fraud."
                    />
                    <Section
                        index={6}
                        title="Prohibited Use"
                        body="You agree not to use Mannitoks for illegal activity, fraud, scams, money laundering, terrorist financing, or prohibited goods/services. We may report and restrict accounts that violate these terms."
                    />
                    <Section
                        index={7}
                        title="Notifications"
                        body="We send essential service notifications (security alerts, receipts, verification prompts). You can manage marketing preferences in Settings, but you may not opt out of essential service notices."
                    />
                    <Section
                        index={8}
                        title="Security"
                        body="Protect your device and account with a strong passcode/biometrics and keep software up to date. Enable multi-factor authentication where available. You are responsible for activity on your account."
                    />
                    <Section
                        index={9}
                        title="Reversals, Refunds & Errors"
                        body="Transfers to Mannitoks users are typically instant and final. Bank transfers may be canceled only if still pending. If you notice an unauthorized or incorrect transfer, contact Support immediately so we can investigate."
                    />
                    <Section
                        index={10}
                        title="Service Availability"
                        body="Services may be interrupted due to maintenance, network issues, partner downtime, or regulatory actions. We strive for high availability but do not guarantee uninterrupted access."
                    />
                    <Section
                        index={11}
                        title="Intellectual Property"
                        body="Mannitoks, including all content, trademarks, and technology, is protected by intellectual property laws. You may not copy, modify, or reverse engineer any part of the app or services."
                    />
                    <Section
                        index={12}
                        title="Termination & Suspension"
                        body="We may suspend or terminate access at any time for suspected fraud, prohibited use, regulatory requirements, or breach of these terms. You may close your account unless restricted by an ongoing review."
                    />
                    <Section
                        index={13}
                        title="Privacy"
                        body="We process personal data in accordance with our Privacy Policy, including sharing with payment partners and regulators as required by law."
                    />
                    <Section
                        index={14}
                        title="Limitation of Liability"
                        body="To the maximum extent permitted by law, Mannitoks is not liable for indirect, incidental, or consequential damages arising from your use of the services."
                    />
                    <Section
                        index={15}
                        title="Governing Law & Dispute Resolution"
                        body="These terms are governed by the laws of [Jurisdiction]. Disputes will be resolved through binding arbitration or as otherwise required by applicable law."
                    />
                    <Section
                        index={16}
                        title="Contact Us"
                        body="Questions about these Terms? Reach us at terms@mannitoks.app."
                    />
                </ScrollView>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    area: {
        flex: 1,
        backgroundColor: COLORS.white,
    },
    container: {
        flex: 1,
        backgroundColor: COLORS.white,
        padding: 16,
    },
    scroll: {
        marginTop: 8,
    },
    leadTitle: {
        fontSize: 16,
        lineHeight: 24,
        color: COLORS.greyscale900,
        marginBottom: 8,
    },
    bold: {
        fontFamily: 'bold',
    },
    section: {
        marginTop: 20,
    },
    sectionTitle: {
        fontSize: 16,
        fontFamily: 'bold',
        color: COLORS.greyscale900,
        marginBottom: 8,
    },
    sectionNumber: {
        fontFamily: 'bold',
    },
    paragraph: {
        fontSize: 14,
        lineHeight: 22,
        color: '#5A5A5A',
        fontFamily: 'regular',
    },
});

export default SettingsTermsOfService;
